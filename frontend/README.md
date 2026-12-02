# Portfolio Web (Next.js)

Interactive UX/UI portfolio: a 2D graph you traverse by scrolling or clicking, with a 3D avatar guide.

**Stack:** Next.js 14 (App Router) · React 18 · TypeScript (strict) · @react-three/fiber · CSS Modules

## Run

```bash
npm ci
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
npm run lint && npm run typecheck && npm test && npm run build
```

## Content

All content is hard-coded in `src/data/portfolio.ts` (nodes, metrics, positions, tools). Edit that file.

## SEO and GitHub Pages

The deployment URL is configured once in `site-config.json`; the Next.js base path,
canonical metadata, sitemap, and logo path are derived from it. Update it if the Pages URL
changes (for example, when using a custom domain). After deployment, submit the sitemap URL
shown in `robots.txt` to Google Search Console and verify the site is crawlable.

## FastAPI integration

Set `API_URL` (e.g. `https://api.example.com`) to fetch
`GET {API_URL}/api/v1/portfolio` while building the static export. GitHub Pages serves static
files, so API data does not refresh on visitor requests; deploy again to publish newer API data.
For GitHub Actions, configure `API_URL` as a repository Actions variable. Leave it unset to use
the bundled content in `src/data/portfolio.ts`. The response is
validated against the portfolio schema before use. If the request fails or the response is
invalid, the build logs the error and uses the bundled data.

Minimal FastAPI endpoint:

```python
from fastapi import FastAPI
app = FastAPI()

@app.get("/api/v1/portfolio")
def portfolio() -> dict:
    return {...}  # same shape as PortfolioData (camelCase keys)
```

Because the fetch runs during the build on the Next.js server, no browser CORS configuration is needed.

## Structure

```
src/app            layout, page (server component, loads data)
src/components     PortfolioExperience (client), graph/, avatar/, ui/
src/hooks          useCameraLoop (scroll → camera, no per-frame React renders)
src/lib            graph math, scroll helper, API client
src/data, types    hard-coded content and TypeScript contracts
```

## Notes

- Keyboard accessible: graph nodes are focusable buttons (Enter/Space); a hidden section list is provided for screen readers.
- Respects `prefers-reduced-motion`.
- If WebGL is unavailable the avatar is skipped and the graph keeps working.
