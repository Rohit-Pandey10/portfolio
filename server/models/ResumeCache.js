/**
 * ResumeCache.js — Mongoose singleton cache for the dynamically compiled resume PDF.
 *
 * Avoids recompiling via latexonline.cc on every click. A fresh PDF is only compiled
 * and stored when:
 *   1. No cached PDF exists yet, OR
 *   2. The solved count crosses a new multiple of 50 (e.g. 350 -> 400), OR
 *   3. The projectsKey signature changes (a project was added/removed/renamed).
 */

const mongoose = require('mongoose');

const ResumeCacheSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'singleton' },
    pdf: { type: Buffer, required: true },
    milestoneSolved: { type: Number, required: true },
    totalSolved: { type: Number, required: true },
    projectsKey: { type: String, required: true },
    generatedAt: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

module.exports = mongoose.model('ResumeCache', ResumeCacheSchema);
