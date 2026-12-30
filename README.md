# Home Staging Directory

Astro + Tailwind static site for a high-performance niche home staging companies directory.

## Current Cities
- Austin, TX (content collection driven + schema)
- Denver, CO
- Dallas–Fort Worth, TX
- Fairfax / Northern Virginia

## Tech Stack
- **Astro** (static output) – excellent PageSpeed / Core Web Vitals
- **Tailwind CSS**
- **Content Collections** for companies (Markdown files in `src/content/companies/`)
- **JSON-LD schema** (LocalBusiness + CollectionPage) for SEO + AIO
- Sitemap integration

## How company data works
Companies live as Markdown files in `src/content/companies/`.  
Frontmatter fields:
- name, citySlug, website, phone, services[], serviceAreas[], description
- rating, reviewCount, address, lastVerified, featured

The Austin page already pulls from the collection and renders schema markup. Other city pages can be migrated the same way.

## Running locally
```bash
cd home-staging-directory
npm install
npm run dev
```

## Automation
A weekly Grok automation researches and verifies companies in the priority cities (including Fairfax / Northern Virginia and Austin). A fresh run was just triggered to fill gaps.

## Next recommended steps
1. Migrate remaining city pages to use `getCollection('companies')`
2. Add more company Markdown files as the automation returns data
3. Deploy to Cloudflare Pages
4. Add simple self-serve sponsored listing form later
