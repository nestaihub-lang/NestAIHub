# NestAIHub — Smart Tools. Better Productivity.

Free, browser-based online tools platform and educational AI blog built with **Astro**, **React**, and **TypeScript** for zero-budget static hosting.

## Project Structure

- `src/config/site.ts` — Central site settings (domain, contact email, featured/popular tools, optional Google Analytics, Google Search Console verification, and Google AdSense publisher ID).
- `src/data/tools.ts` — Metadata, instructions, examples, features, benefits, limitations, and FAQs for all 20 tools.
- `src/components/tools/` — React interactive implementations for all 20 tools (100% local browser processing).
- `src/content/blog/` — Markdown blog articles with validated frontmatter (`draft`, `category`, `pubDate`, `updatedDate`, `seoTitle`, `description`, `featuredImage`).
- `src/pages/` — Static routes for Homepage, Tools, Categories, Blog, Informational/Legal pages, HTML Sitemap, and Custom 404.
- `scripts/manage-content.mjs` — Safe local CLI for listing, creating, publishing, drafting, and deleting blog articles.

## Safe Content Management Workflow

Because NestAIHub is a zero-budget static site with no paid database or server-side auth, we avoid insecure public `/admin` panels or hardcoded frontend passwords. Manage content safely via local files:

```bash
# List all articles and draft/published status
npm run content:list

# Create a new draft article
npm run content:new -- "My New Guide" "AI Guides"

# Publish or unpublish an article
npm run content:publish -- my-new-guide
npm run content:draft -- my-new-guide

# Delete an article (asks for confirmation)
npm run content:delete -- my-new-guide
```

To edit site-wide settings (contact email, featured tools, Analytics ID, Search Console verification, or AdSense publisher ID), update `src/config/site.ts` and rebuild.

## Development & Build Commands

```bash
npm run dev       # Start local dev server
npm run typecheck # Run TypeScript check
npm run build     # Build static production output into dist/
npm run preview   # Preview production build locally
```

## Hosting & Deployment

Run `npm run build` and upload the generated `dist/` folder to any free static hosting provider:
- **Cloudflare Pages** (Build command: `npm run build`, Output directory: `dist`)
- **Netlify** (Build command: `npm run build`, Publish directory: `dist`)
- **Vercel** (Framework: Astro, Output directory: `dist`)
- **Shared Hosting (cPanel / Apache / Nginx)**: Upload contents of `dist/` to `public_html/`.
