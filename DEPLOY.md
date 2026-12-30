# Cloudflare Pages Deployment Checklist

## 1. Prepare the project
- [x] Astro project with `output: 'static'`
- [x] `npm run build` produces a `dist/` folder
- [x] Sitemap integration enabled
- [x] Content collections for companies
- [x] JSON-LD schema on city pages
- [x] `.gitignore` present

## 2. Local test (optional but recommended)
```bash
cd home-staging-directory
npm install
npm run build
npm run preview
```
Open http://localhost:4321 and verify pages + company data.

## 3. Push to GitHub
```bash
git init
git add .
git commit -m "Initial home staging directory"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/home-staging-directory.git
git push -u origin main
```

## 4. Create Cloudflare Pages project
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → Pages → Create a project
2. Connect to Git → Select your repository
3. Configure build settings:
   - **Framework preset**: Astro
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (or the subfolder if the project is not at the repo root)
4. Environment variables: none required for the basic static site
5. Save and Deploy

## 5. Custom domain (recommended)
- In the Pages project → Custom domains → Add your domain
- Update DNS as instructed by Cloudflare (usually a CNAME)

## 6. Post-deploy checks
- [ ] Homepage loads
- [ ] All four city pages load and show companies
- [ ] Schema markup is present (view source or use Google Rich Results Test)
- [ ] Sitemap is available at `/sitemap-index.xml`
- [ ] PageSpeed Insights score (should be excellent with Astro static)

## Alternative: Direct deploy with Wrangler
```bash
npm run build
npx wrangler pages deploy dist --project-name=home-staging-directory
```

## Future monetization notes
- The `/add-your-company` page is a skeleton form.
- Connect it to Formspree / Tally / Cloudflare Forms for free submissions.
- For paid featured listings, add Stripe Checkout and a simple admin flag on the company Markdown (or move to a CMS later).
