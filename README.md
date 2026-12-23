# DT SOLUTION — Website

Official website for **DT SOLUTION** (*Smart Solutions for a Better Tomorrow*), a Sri Lanka-based IT company delivering web development, POS & billing software, custom management systems, mobile apps, UI/UX design, and IoT solutions.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # Production bundle in ./dist
npm run preview  # Preview production build
```

## Deployment

- **Vercel**: Uses `vercel.json` SPA rewrites automatically.
- **GitHub Pages**: Build with `GITHUB_PAGES=true npm run build` (uses `/dtsolution-web/` base path).
