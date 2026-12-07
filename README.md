# Gurwix Landing

Public marketing website for **Gurwix School Management System**.

This is a Next.js App Router site that statically exports to HTML/CSS/JS. There is no login, signup, or portal authentication on this site.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production static export to `out/` |
| `npm run start` | Serve the `out/` folder locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm run start
```

Build output directory: **`out/`**

## Deployment

### Vercel

Connect the GitHub repo and deploy. `vercel.json` provides SPA-style rewrites for unknown paths while keeping static assets intact.

### Static hosting / cPanel / Apache

1. Run `npm run build`
2. Upload the contents of `out/` to your web root
3. Ensure `.htaccess` is present (copied from `public/.htaccess` into `out/`) so unknown paths fall back to `index.html`

### Environment

This marketing site does not require runtime API environment variables. Screenshot capture tooling under `scripts/` is optional and development-only.

## Project structure

```text
src/app          # App Router pages and global styles
src/components   # Landing page sections
src/data         # Content + screenshot catalog
public/logo      # Brand logo
public/screenshots
scripts          # Optional portal screenshot capture tooling
```
