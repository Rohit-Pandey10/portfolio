/**
 * server.js — Express entry point
 *
 * Responsibilities:
 *   - Load environment variables
 *   - Connect to MongoDB
 *   - Configure middleware (CORS, JSON parsing)
 *   - Mount routes
 *   - Start listening
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const axios = require('axios');
const connectDB = require('./config/db');
const statsRoutes = require('./routes/statsRoutes');
const ResumeCache = require('./models/ResumeCache');
const {
  healthLimiter,
  globalApiLimiter,
  statsLimiter,
  statsRefreshLimiter,
  compileLatexLimiter,
  compileLatexRefreshLimiter,
} = require('./middleware/rateLimiters');

const app = express();
const PORT = process.env.PORT || 5001;

// Trust exactly one proxy hop (Vercel edge proxy) so req.ip reflects the
// real client IP without trusting arbitrary spoofed X-Forwarded-For entries.
app.set('trust proxy', 1);
app.disable('x-powered-by');

// ─── Database ─────────────────────────────────────────────────────────────
connectDB();

// ─── Middleware ───────────────────────────────────────────────────────────
app.use(
  cors({
    origin: '*', // Allow all origins for this public portfolio API (Vercel preview domains, etc.)
    methods: ['GET', 'POST'],
    exposedHeaders: ['RateLimit-Limit', 'RateLimit-Remaining', 'RateLimit-Reset', 'Retry-After'],
    optionsSuccessStatus: 200,
  })
);
// Rate-limit /api/* before JSON body parsing so flooded requests are rejected cheaply.
app.use('/api', globalApiLimiter);
// Explicit body-size cap accommodates valid <=100k-char LaTeX JSON payloads (with escaping) while blocking oversized DoS payloads.
app.use(express.json({ limit: '150kb' }));

// ─── Routes ───────────────────────────────────────────────────────────────

// Health check — used in smoke tests after each build phase
app.get('/api/health', healthLimiter, (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// CP stats endpoint (both aliases share the same rate-limit buckets)
app.use('/api/cp-stats', statsLimiter, statsRefreshLimiter, statsRoutes);
app.use('/api/stats', statsLimiter, statsRefreshLimiter, statsRoutes);

// In-memory L1 cache for warm instances (avoids even a MongoDB round-trip).
let memoryResumeCache = null;

// Compile LaTeX to PDF via latex.ytotech.com (fast POST API), with latexonline.cc as backup.
async function compileLatexToPdf(tex) {
  // Primary: latex.ytotech.com (typically ~2-4s)
  try {
    const ytoResponse = await axios.post(
      'https://latex.ytotech.com/builds/sync',
      {
        compiler: 'pdflatex',
        resources: [{ main: true, content: tex }],
      },
      {
        headers: { 'Content-Type': 'application/json' },
        responseType: 'arraybuffer',
        timeout: 15000,
        maxContentLength: 5 * 1024 * 1024,
        maxBodyLength: 256 * 1024,
        validateStatus: () => true,
      }
    );

    const ytoType = ytoResponse.headers['content-type'] || '';
    if (ytoResponse.status >= 200 && ytoResponse.status < 300 && ytoType.includes('application/pdf')) {
      return { ok: true, pdf: Buffer.from(ytoResponse.data), compiler: 'ytotech' };
    }

    console.warn('[Resume] ytotech compiler rejected document:', {
      status: ytoResponse.status,
      contentType: ytoType,
      diagnostic: Buffer.from(ytoResponse.data || '').toString('utf8').slice(0, 600),
    });
  } catch (ytoErr) {
    console.warn('[Resume] ytotech compiler failed, trying latexonline.cc:', ytoErr.message);
  }

  // Backup: latexonline.cc
  const backupResponse = await axios.get('https://latexonline.cc/compile', {
    params: { text: tex },
    responseType: 'arraybuffer',
    timeout: 15000,
    maxContentLength: 5 * 1024 * 1024,
    validateStatus: () => true,
  });

  const backupType = backupResponse.headers['content-type'] || '';
  if (backupResponse.status >= 200 && backupResponse.status < 300 && backupType.includes('application/pdf')) {
    return { ok: true, pdf: Buffer.from(backupResponse.data), compiler: 'latexonline' };
  }

  return {
    ok: false,
    status: backupResponse.status,
    diagnostic: Buffer.from(backupResponse.data || '').toString('utf8').slice(0, 1000),
  };
}

// LaTeX compiler proxy with 50-question milestone caching (memory + MongoDB).
// Recompiles only when totalSolved crosses a multiple of 50 (e.g. 350 -> 400),
// when projectsKey changes (project added/removed/renamed), or when no cache exists.
app.post('/api/compile-latex', compileLatexLimiter, compileLatexRefreshLimiter, async (req, res, next) => {
  const tex = req.body?.tex;
  if (typeof tex !== 'string' || tex.length === 0 || tex.length > 100000) {
    return res.status(400).json({ error: 'A valid LaTeX document is required.' });
  }

  const rawSolved = Number(req.body?.totalSolved);
  const totalSolved = Number.isFinite(rawSolved) && rawSolved >= 0 ? Math.floor(rawSolved) : 0;
  const milestoneSolved = Math.floor(totalSolved / 50) * 50;
  const projectsKey = typeof req.body?.projectsKey === 'string' ? req.body.projectsKey.slice(0, 500) : 'default';
  const forceRefresh = req.query.refresh === 'true';

  // 0. Check in-memory L1 cache first (instant on warm serverless/local instances)
  if (
    !forceRefresh &&
    memoryResumeCache?.pdf &&
    memoryResumeCache.milestoneSolved === milestoneSolved &&
    memoryResumeCache.projectsKey === projectsKey
  ) {
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Rohit_Pandey_Resume.pdf"',
      'Cache-Control': 'no-store',
      'X-Resume-Cache': 'MEMORY-HIT',
      'X-Resume-Milestone': String(milestoneSolved),
    });
    return res.send(memoryResumeCache.pdf);
  }

  // 1. Check MongoDB L2 cache (best-effort; never block if DB is down)
  let cachedDoc = null;
  try {
    cachedDoc = await ResumeCache.findOne({ key: 'singleton' }).lean();
  } catch (dbErr) {
    console.warn('[Resume] Cache read failed:', dbErr.message);
  }

  const cacheHit =
    !forceRefresh &&
    cachedDoc?.pdf &&
    cachedDoc.milestoneSolved === milestoneSolved &&
    cachedDoc.projectsKey === projectsKey;

  if (cacheHit) {
    const pdfBuffer = Buffer.isBuffer(cachedDoc.pdf)
      ? cachedDoc.pdf
      : Buffer.from(cachedDoc.pdf.buffer || cachedDoc.pdf);

    memoryResumeCache = { pdf: pdfBuffer, milestoneSolved, projectsKey };
    console.info(`[Resume] Serving cached PDF (milestone=${milestoneSolved}, projectsKey=${projectsKey})`);
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Rohit_Pandey_Resume.pdf"',
      'Cache-Control': 'no-store',
      'X-Resume-Cache': 'HIT',
      'X-Resume-Milestone': String(milestoneSolved),
    });
    return res.send(pdfBuffer);
  }

  // 2. Cache miss — compile a fresh PDF
  try {
    const compiled = await compileLatexToPdf(tex);
    if (!compiled.ok) {
      console.error('[Resume] All LaTeX compilers failed:', compiled);

      // Serve stale cached PDF if available instead of failing
      if (cachedDoc?.pdf) {
        const staleBuffer = Buffer.isBuffer(cachedDoc.pdf)
          ? cachedDoc.pdf
          : Buffer.from(cachedDoc.pdf.buffer || cachedDoc.pdf);
        res.set({
          'Content-Type': 'application/pdf',
          'Content-Disposition': 'attachment; filename="Rohit_Pandey_Resume.pdf"',
          'Cache-Control': 'no-store',
          'X-Resume-Cache': 'STALE',
          'X-Resume-Milestone': String(cachedDoc.milestoneSolved),
        });
        return res.send(staleBuffer);
      }

      return res.status(502).json({ error: 'Remote LaTeX compilation failed.', detail: compiled.diagnostic });
    }

    const freshPdf = compiled.pdf;
    memoryResumeCache = { pdf: freshPdf, milestoneSolved, projectsKey };

    // 3. Persist the new milestone PDF in MongoDB (best-effort)
    try {
      await ResumeCache.findOneAndUpdate(
        { key: 'singleton' },
        {
          key: 'singleton',
          pdf: freshPdf,
          milestoneSolved,
          totalSolved,
          projectsKey,
          generatedAt: new Date(),
        },
        { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
      );
      console.info(`[Resume] Cached new PDF (milestone=${milestoneSolved}, projectsKey=${projectsKey})`);
    } catch (dbErr) {
      console.warn('[Resume] Cache write failed (PDF still returned):', dbErr.message);
    }

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Rohit_Pandey_Resume.pdf"',
      'Cache-Control': 'no-store',
      'X-Resume-Cache': 'MISS',
      'X-Resume-Milestone': String(milestoneSolved),
    });
    return res.send(freshPdf);
  } catch (error) {
    if (cachedDoc?.pdf) {
      const staleBuffer = Buffer.isBuffer(cachedDoc.pdf)
        ? cachedDoc.pdf
        : Buffer.from(cachedDoc.pdf.buffer || cachedDoc.pdf);
      res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Rohit_Pandey_Resume.pdf"',
        'Cache-Control': 'no-store',
        'X-Resume-Cache': 'STALE',
        'X-Resume-Milestone': String(cachedDoc.milestoneSolved),
      });
      return res.send(staleBuffer);
    }
    return next(error);
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err?.type === 'entity.too.large' || err?.status === 413) {
    return res.status(413).json({ success: false, error: 'Request payload too large.' });
  }
  if (err instanceof SyntaxError && err?.status === 400 && 'body' in err) {
    return res.status(400).json({ success: false, error: 'Invalid JSON payload.' });
  }
  console.error('[Server] Unhandled error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

// ─── Start ────────────────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`[Server] Listening on http://localhost:${PORT}`);
    console.log(`[Server] Health: http://localhost:${PORT}/api/health`);
    console.log(`[Server] CP Stats: http://localhost:${PORT}/api/cp-stats`);
  });
}

// Export the Express API for Vercel serverless functions
module.exports = app;
