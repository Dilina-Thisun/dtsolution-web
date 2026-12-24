# DT SOLUTION — Website

Official website for **DT SOLUTION** (*Smart Solutions for a Better Tomorrow*), a Sri Lanka-based IT company delivering web development, POS & billing software, custom management systems, mobile apps, UI/UX design, and IoT solutions.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # Production bundle in ./dist
npm run preview  # Preview production build
```

## Hybrid AI Chatbot

The site includes a floating **Ask DT AI** assistant with WhatsApp handoff:
- **Works immediately with zero setup:** Built-in smart assistant pulls live answers from `src/data/*.js` (works locally, on GitHub Pages, and on Vercel).
- **Upgrade to real Gemini AI on Vercel:**
  1. Get a free API key from Google AI Studio.
  2. In Vercel → **Project Settings → Environment Variables**, add `GEMINI_API_KEY`.
  3. Redeploy — `/api/chat` activates automatically (supports English, Sinhala & Singlish).

See `.env.example` for optional settings (e.g. `GEMINI_MODEL`).

## Deployment

- **Vercel**: Uses `vercel.json` (excludes `/api/*` from SPA rewrites).
- **GitHub Pages**: Build with `GITHUB_PAGES=true npm run build` (uses `/dtsolution-web/` base path).
