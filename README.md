# Rohit Pandey — Personal Portfolio

A personal portfolio website and live competitive programming telemetry hub for Rohit Pandey, a second-year B.Tech Computer Engineering student at D. J. Sanghvi College of Engineering, Mumbai.

**Live:** [rohit-pandey10.vercel.app](https://rohit-pandey10.vercel.app)

**Stack:** MongoDB · Express.js · React.js · Node.js (MERN) | Vite + Tailwind CSS (client) | MVC architecture (server)

---

## Project Structure

```
portfolio/
  client/          React app (Vite + Tailwind CSS)
  server/          Express MVC backend
  .env.example     Required environment variables
  README.md        This file
```

## Getting Started

### Prerequisites

- Node.js ≥ 20 (v24 LTS recommended)
- MongoDB running locally or a MongoDB Atlas URI

### 1. Clone & install

```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env and set MONGO_URI to your MongoDB connection string
```

### 3. Run in development

```bash
# Terminal 1 — server (port 5001)
cd server && npm run dev

# Terminal 2 — client (port 5173)
cd client && npm run dev
```

### 4. Smoke test (server)

```bash
curl http://localhost:5001/api/health
curl http://localhost:5001/api/cp-stats
```

### 5. Production build (client)

```bash
cd client && npm run build
```

---

## Environment Variables

See `.env.example` for all required variables.

| Variable | Description | Default |
|---|---|---|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/portfolio` |
| `PORT` | Express server port | `5001` |
| `CACHE_TTL_MINUTES` | How long CP stats cache is valid | `15` |
| `CLIENT_URL` | Allowed CORS origin | `http://localhost:5173` |

---

## CP Stats — Fetch Strategy

The `/api/cp-stats` endpoint uses a 4-tier fallback chain:

1. **Tier 1 — MongoDB Cache** (fresh if < 15 min)
2. **Tier 2 — Individual platform APIs & scrapers** (`codeforcesService.js`, `leetcodeService.js`, `codechefService.js`, `atcoderService.js`)
3. **Tier 3 — Stale cached MongoDB document**
4. **Tier 4 — Hardcoded fallback constants**

`cpAggregator.js` orchestrates this chain. The controller calls only the aggregator.

**Total Problems Solved = LeetCode solved + Codeforces solved + CodeChef solved**.

---

## Sections

- **Hero** — Poster-style name treatment, primary Resume action button, stat cards (dynamic CP data)
- **About** — Personal summary
- **Skills** — Grouped by category with honest proficiency labels:
  - **Languages**: C++ (Comfortable), C (Comfortable), JavaScript (Comfortable), Java (Learning), SQL (Comfortable)
  - **Frontend**: HTML5 (Comfortable), CSS3 (Comfortable), Tailwind CSS (Comfortable), React.js (Comfortable), Next.js (Learning)
  - **Backend & DB**: Node.js (Comfortable), Express.js (Comfortable), MongoDB (Comfortable)
  - **Tools & Concepts**: Git & GitHub (Comfortable), REST APIs (Comfortable), Postman (Comfortable), LaTeX (Exploring), LLM APIs / prompt engineering (Learning)
- **Competitive Programming** — Live stats dashboard with heatmap
- **Projects** — Featured case-study cards with responsive dual-pane layout, interactive browser & terminal mockups, and live deployment links:
  - **BrandLoom — AI Brand Strategy & Marketing Platform**: Adaptive Socratic dialogue engine, dual-LLM pipeline (Groq + Gemini failover), and design token synthesizer with live viewport preview ([brand-loom.vercel.app](https://brand-loom.vercel.app/)).
  - **JakeResume — LaTeX Resume Platform**: Full-stack resume builder with client-side reactive LaTeX generation, live page-budget warnings, and 3-tier compilation engine ([jake-resume-builder10.vercel.app](https://jake-resume-builder10.vercel.app/)).
  - **MERN Authentication System**: Backend MVC authentication system with JWT and bcrypt password hashing.
- **Education** — D. J. Sanghvi College of Engineering, B.Tech CE 2025–2029 (CGPA 9.32)
- **Contact** — Email ([rohitpdev10@gmail.com](mailto:rohitpdev10@gmail.com)), GitHub, LinkedIn ([linkedin.com/in/rohit-pandey-dev](https://www.linkedin.com/in/rohit-pandey-dev/))

---

## Tech Versions

| Package | Version |
|---|---|
| Node.js | v24.14.0 (LTS) |
| Express | 5.2.1 |
| Mongoose | 9.9.2 |
| React | 19.2.8 |
| Vite | 8.2.1 |
| Tailwind CSS | 4.3.3 |
| Axios | 1.9.0 |
| Cheerio | 1.2.0 |
