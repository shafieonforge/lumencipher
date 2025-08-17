# LumenCipher Architecture Refactor — Starter Bundle

This bundle gives you **ready-to-commit files** to implement the long‑term fix:
- hydration-safe theme (no React provider needed)
- sections-only composition for landing
- route-only SEO/JSON-LD
- import guardrails + basic e2e + optional Lighthouse

## How to apply

1. **Copy files** into your repo root (preserving paths).
   - Merge `src/` and `.github/` directories.
   - If you already have files with same names, diff and merge manually.

2. **Add the pre-hydration theme scripts** to your `index.html` (or framework head):
   - Open `snippets/head-theme-script.html` and paste its contents into `<head>` **before your JS bundle**.

3. **Wire styles**
   - Ensure your build includes `src/styles/global.css` globally (e.g., import it once in your app root).

4. **Install dev dependencies**
   ```bash
   npm i -D @playwright/test web-vitals lighthouse-ci wait-on micromatch madge
   npx playwright install --with-deps
   ```

5. **ESLint rule (optional but recommended)**
   - In `.eslintrc.*` add:
     ```js
     plugins: ["local"],
     rules: { "local/no-cross-page-imports": "error" },
     ```
   - And point `require` path to `./tools/eslint-plugin-local` (already included).

6. **Add scripts to `package.json`**
   ```json
   {
     "scripts": {
       "lint": "eslint . --ext .ts,.tsx",
       "check:graph": "node tools/check-import-graph.js",
       "test:e2e": "playwright test",
       "ci": "npm run lint && npm run check:graph && npm run build && npm run test:e2e"
     }
   }
   ```

7. **Pages/Sections**
   - Landing uses only `src/sections/*`. Do **not** import from `src/pages/*` inside `src/pages/index.tsx`.
   - Route pages (`/api-modules`, `/deployment`, `/compliance`) use `src/components/Seo.tsx` for `<title>`, `<meta>`, and JSON‑LD.

8. **Run locally**
   ```bash
   npm run build
   npm run start
   npx playwright test
   ```

9. **Open PRs as outlined**
   - PR 1: Theme + global cleanup
   - PR 2: Pages/Sections refactor
   - PR 3: Lazy strategy + budgets
   - PR 4: A11y + Observability

## Notes
- This bundle is framework-agnostic React. If you’re on Next/Remix, keep the same file split but put the head scripts in the appropriate layout/head component.
- Replace placeholder section content with your real UI.
