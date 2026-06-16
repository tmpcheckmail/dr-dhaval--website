# Dr Dhaval Kulkarni – Radiology Knowledge Platform

A professional educational website for Dr Dhaval Kulkarni, Lead and Senior Consultant Radiologist, KIMS Hospitals Bangalore.

---

## Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | **Next.js 14** (App Router, static export) | Fast, SEO-friendly, Markdown-ready, Vercel/Netlify native |
| Styling | **Vanilla CSS** (design token system) | No framework bloat, full control, maintainable |
| Content | **Markdown / MDX** files in `/content/` | Add new articles by dropping a file — no database needed |
| Parsing | **gray-matter** + **remark** | Industry standard Markdown → HTML pipeline |
| Fonts | Google Fonts: Playfair Display + Inter | Premium academic look |
| Deployment | Vercel / Netlify / GitHub Pages | Free tier, global CDN, instant deploy |

---

## Project Structure

```
dr-dhaval-website/
├── content/                       ← ALL YOUR CONTENT LIVES HERE
│   ├── articles/                  ← Articles (radiology quality, AI, workflow)
│   ├── patient-education/         ← Patient guides (CT, MRI, safety, etc.)
│   ├── doctor-guides/             ← Clinical guides for referring doctors
│   ├── reporting-templates/       ← Structured reporting templates
│   └── cases/                     ← Teaching cases
│
├── src/
│   ├── app/
│   │   ├── layout.tsx             ← Root layout (Header + Footer + fonts + SEO)
│   │   ├── page.tsx               ← Home page
│   │   ├── about/page.tsx
│   │   ├── for-patients/
│   │   │   ├── page.tsx           ← Patient section index
│   │   │   └── [slug]/page.tsx    ← Dynamic article page
│   │   ├── for-doctors/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── radiology-learning/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── structured-reporting/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── articles/
│   │   │   ├── page.tsx
│   │   │   ├── ArticlesClient.tsx ← Client-side search/filter
│   │   │   └── [slug]/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   ├── content-disclaimer/page.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   │
│   ├── components/
│   │   ├── Header.tsx             ← Sticky nav with mobile menu
│   │   ├── Footer.tsx             ← Footer with disclaimer
│   │   └── ui.tsx                 ← DisclaimerBox, CalloutBox, Cards, Breadcrumb, etc.
│   │
│   ├── lib/
│   │   └── content.ts             ← Markdown file reader utility
│   │
│   └── styles/
│       └── globals.css            ← Full design system (tokens, typography, components)
│
├── public/
│   └── (favicon, og-image, etc. — add your own)
│
├── next.config.js
├── package.json
└── tsconfig.json
```

---

## Run Locally

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

### Build for production (test locally)
```bash
npm run build
```
This generates a static site in the `out/` folder.

---

## Deploy

### Option A: Vercel (Recommended — easiest)

1. Push your project to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Framework: **Next.js** (auto-detected)
5. Click Deploy

Every push to `main` will auto-deploy. Preview deployments for every branch.

### Option B: Netlify

1. Push to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → New site from Git
3. Build command: `npm run build`
4. Publish directory: `out`
5. Deploy

For Netlify contact forms, add `netlify` attribute to the `<form>` tag and a hidden input:
```html
<form netlify name="contact">
  <input type="hidden" name="form-name" value="contact" />
  ...
</form>
```

### Option C: GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "next build && touch out/.nojekyll && gh-pages -d out"

npm run deploy
```

---

## Adding New Content

This is the most important section. You add content by creating Markdown files — no code required.

### Frontmatter Template

Every content file starts with frontmatter (the section between `---`):

```markdown
---
title: Your Article Title Here
description: A brief 1-2 sentence description for SEO and card previews.
category: Structured Reporting
date: "2025-01-15"
author: Dr Dhaval Kulkarni
tags: [CT, Reporting Template, Oncology]
disclaimer: "This article is for educational purposes only."
featured: false
seoTitle: "Optional custom SEO title (defaults to title)"
seoDescription: "Optional custom meta description (defaults to description)"
---

Your article content in Markdown goes here...
```

---

### ➕ Add a New Article

1. Go to `content/articles/`
2. Create a new file: `my-article-title.md`
   - Use **lowercase, hyphens, no spaces** for filenames
   - Example: `emergency-radiology-audit.md`
3. Copy the frontmatter template above and fill in:
   - `title`, `description`, `category`, `date`, `tags`
4. Write your article below the closing `---`
5. The article will appear at `/articles/my-article-title`

**Categories to use:** `Structured Reporting` · `Radiology Quality` · `AI in Radiology` · `Department Workflow` · `Resident Teaching` · `Oncology Imaging` · `Emergency Imaging` · `Patient Education`

---

### ➕ Add a Patient Education Article

1. Go to `content/patient-education/`
2. Create file: `what-is-pet-scan.md`
3. Use frontmatter with `category: Patient Education`
4. Available at `/for-patients/what-is-pet-scan`

---

### ➕ Add a Doctor Guide

1. Go to `content/doctor-guides/`
2. Create file: `mri-brain-request-checklist.md`
3. Available at `/for-doctors/mri-brain-request-checklist`

---

### ➕ Add a Reporting Template

1. Go to `content/reporting-templates/`
2. Create file: `mri-shoulder.md`
3. Use `category: MRI` in frontmatter (or CT, CTA, HRCT, etc.)
4. Available at `/structured-reporting/mri-shoulder`

Suggested structure for templates:
```markdown
## Indication
## Technique
## Structured Report Checklist
### [Section Name]
- Checklist item
- Checklist item
## Impression Format
## Common Pitfalls
```

---

### ➕ Add a Teaching Case

1. Go to `content/cases/`
2. Create file: `pneumothorax-tension-ct.md`
3. Use `category: Chest` (or Abdomen, Head & Neck, Oncology, etc.)
4. Available at `/radiology-learning/pneumothorax-tension-ct`
5. **Always include de-identification disclaimer in frontmatter:**
   `disclaimer: "Fully de-identified case for educational purposes only."`

---

## Before Making the Website Public

Replace these before launch:

| What | Where | Replace with |
|---|---|---|
| Domain URL | `src/app/sitemap.ts` | Your actual domain |
| Domain URL | `src/app/robots.ts` | Your actual domain |
| Domain URL | `src/app/layout.tsx` | Your actual domain (Schema.org) |
| Email contact | `src/app/contact/page.tsx` | Your official professional email or hospital contact |
| "REPLACE WITH YOUR DOMAIN" | `next.config.js` | (if adding domain-specific config) |
| Favicon | `public/favicon.ico` | Your own favicon |
| OG Image | `public/og-image.png` | A 1200×630 professional image |
| Google Analytics | `src/app/layout.tsx` | Add GA4 script if desired |
| Contact form | `src/app/contact/page.tsx` | Connect to Netlify Forms, Formspree, or EmailJS |

---

## Maintenance

### Update an existing article
Open the `.md` file in `content/` and edit the content. Redeploy (or push to GitHub for auto-deploy).

### Remove an article
Delete the `.md` file. The page will return 404.

### Add a new nav link
Edit `src/components/Header.tsx` → `navLinks` array.

### Change the design colours
Edit `src/styles/globals.css` → `:root {}` section at the top.

---

## Medical Compliance Notes

- ✅ No patient testimonials
- ✅ No "best", "top", "guaranteed" claims
- ✅ No patient-identifiable data
- ✅ Medical disclaimer on every page (Footer + DisclaimerBox components)
- ✅ Privacy Policy page
- ✅ Content Disclaimer page
- ✅ De-identification notice on all teaching cases
- ✅ "Educational content only. Not a substitute for professional medical consultation."
- ✅ Emergency services redirect on Contact page

---

## SEO Features

- Per-page `<title>` and `<meta description>`
- Open Graph tags
- Schema.org Person markup (Dr Dhaval Kulkarni)
- Schema.org Article markup (articles)
- Auto-generated Sitemap at `/sitemap.xml`
- Robots.txt at `/robots.txt`
- Semantic HTML throughout
- Accessible headings hierarchy
- Alt text placeholders on all images

---

*Built for Dr Dhaval Kulkarni · KIMS Hospitals, Bangalore · 2025*
