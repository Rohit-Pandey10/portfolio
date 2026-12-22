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

const app = express();
const PORT = process.env.PORT || 5001;

// ─── Database ─────────────────────────────────────────────────────────────
connectDB();

// ─── Middleware ───────────────────────────────────────────────────────────
app.use(
  cors({
    origin: '*', // Allow all origins for this public portfolio API (Vercel preview domains, etc.)
    methods: ['GET', 'POST'],
    optionsSuccessStatus: 200,
  })
);
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────

// Health check — used in smoke tests after each build phase
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// CP stats endpoint
app.use('/api/cp-stats', statsRoutes);
app.use('/api/stats', statsRoutes);

// In-memory L1 cache for warm instances (avoids even a MongoDB round-trip).
let memoryResumeCache = null;

// LaTeX compiler proxy with 50-question milestone caching (memory + MongoDB).
// Recompiles only when totalSolved crosses a multiple of 50 (e.g. 350 -> 400),
// when projectsKey changes (project added/removed/renamed), or when no cache exists.
app.post('/api/compile-latex', async (req, res, next) => {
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

  // 2. Cache miss — compile a fresh PDF via latexonline.cc
  try {
    const compilerResponse = await axios.get('https://latexonline.cc/compile', {
      params: { text: tex },
      responseType: 'arraybuffer',
      timeout: 30000,
      validateStatus: () => true,
    });

    const contentType = compilerResponse.headers['content-type'] || '';
    if (compilerResponse.status < 200 || compilerResponse.status >= 300 || !contentType.includes('application/pdf')) {
      const diagnostic = Buffer.from(compilerResponse.data || '').toString('utf8').slice(0, 2000);
      console.error('[Resume] Remote LaTeX compiler rejected the document:', {
        status: compilerResponse.status,
        contentType,
        diagnostic,
      });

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

      return res.status(502).json({ error: 'Remote LaTeX compilation failed.', detail: diagnostic });
    }

    const freshPdf = Buffer.from(compilerResponse.data);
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
