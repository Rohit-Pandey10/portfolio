/**
 * rateLimiters.js — Tiered Express rate limiters for /api/*
 *
 * Serverless Caveat (Vercel):
 *   The default express-rate-limit MemoryStore is scoped to a single Node.js
 *   process / warm serverless instance. Counters reset on cold starts and are
 *   NOT shared across concurrent Vercel instances. For strict global
 *   enforcement across instances, pass a distributed `store` (e.g.
 *   `rate-limit-redis` or `@upstash/ratelimit`) into `createLimiter` via
 *   environment variables.
 *
 * Proxy / IP handling:
 *   Requires `app.set('trust proxy', 1)` in server.js so `req.ip` resolves to
 *   the client IP behind Vercel's single edge proxy without trusting arbitrary
 *   spoofed leftmost `X-Forwarded-For` entries.
 */

const { rateLimit } = require('express-rate-limit');

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;
const ONE_MINUTE_MS = 60 * 1000;

function createLimiter({ windowMs, limit, message, skip }) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: true, // Sends RateLimit-Limit, RateLimit-Remaining, RateLimit-Reset (+ Retry-After on 429)
    legacyHeaders: false,  // Disable deprecated X-RateLimit-* headers
    skip,
    handler: (req, res, _next, options) => {
      const retryAfterHeader = Number(res.getHeader('Retry-After'));
      const retryAfterSeconds = Number.isFinite(retryAfterHeader) && retryAfterHeader > 0
        ? Math.ceil(retryAfterHeader)
        : Math.max(1, Math.ceil((options.windowMs || FIFTEEN_MINUTES_MS) / 1000));

      res.set('Retry-After', String(retryAfterSeconds));
      res.status(options.statusCode || 429).json({
        success: false,
        error: message,
        retryAfterSeconds,
      });
    },
  });
}

// Health check: relaxed limit so uptime monitors are never throttled
const healthLimiter = createLimiter({
  windowMs: ONE_MINUTE_MS,
  limit: 120,
  message: 'Too many health check requests. Please slow down.',
});

// Global API baseline: applies to all /api/* routes (including /api/* 404 probes),
// skipping GET/HEAD /api/health so monitors do not consume API quota.
const globalApiLimiter = createLimiter({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 60,
  message: 'Too many API requests from this IP. Please try again later.',
  skip: (req) =>
    (req.method === 'GET' || req.method === 'HEAD') &&
    (req.path === '/health' || req.path === '/health/'),
});

// CP stats reads (/api/cp-stats and /api/stats share this bucket)
const statsLimiter = createLimiter({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 30,
  message: 'Too many stats requests. Please try again later.',
});

// CP stats forced refresh (?refresh=true bypasses Mongo cache & triggers 4 external APIs/scrapers)
const statsRefreshLimiter = createLimiter({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 2,
  message: 'Too many forced stats refresh requests. Please wait before refreshing again.',
  skip: (req) => req.query.refresh !== 'true',
});

// Resume LaTeX compilation (MongoDB binary cache read/write + external compiler call)
const compileLatexLimiter = createLimiter({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 5,
  message: 'Too many resume compilation requests. Please try again later.',
});

// Resume forced recompilation (?refresh=true bypasses L1 memory & L2 Mongo cache)
const compileLatexRefreshLimiter = createLimiter({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 1,
  message: 'Too many forced resume recompilation requests. Please wait before refreshing again.',
  skip: (req) => req.query.refresh !== 'true',
});

module.exports = {
  healthLimiter,
  globalApiLimiter,
  statsLimiter,
  statsRefreshLimiter,
  compileLatexLimiter,
  compileLatexRefreshLimiter,
};
