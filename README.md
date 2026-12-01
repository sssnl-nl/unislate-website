# Unislate

**Products Built to Last** — by [SAGOUS B.V.](https://www.unislate.com/)

Unislate is a suite of AI-powered SaaS products for finance teams, covering analytics, automation, document management, HR, and form building. This repository contains the full source code for the marketing website at [unislate.com](https://www.unislate.com/).

---

## Tech Stack

| Layer        | Technology                                   |
| ------------ | -------------------------------------------- |
| Build Tool   | [Vite 6](https://vitejs.dev/)                |
| Frontend     | Vanilla HTML · CSS · JavaScript (ES modules) |
| Hosting      | [Vercel](https://vercel.com/)                |
| Email API    | [Resend](https://resend.com/)                |
| Phone Lib    | [libphonenumber-js](https://github.com/catamphetamine/libphonenumber-js) |

---

## Project Structure

```
unislate-website/
│
├── index.html              # Homepage — entry point for Vite
├── about.html              # About Us page
├── contact.html            # Contact page with form
├── blogs.html              # Blog listing page
│
├── esyned.html             # eSyneD product page (source template)
├── forms.html              # Forms product page
├── hrms.html               # HRMS product page (source template)
├── scanduro.html           # Scanduro product page
├── lagnora.html            # Lagnora product page
│
├── esyned/index.html       # eSyneD clean-URL route (/esyned)
├── forms/index.html        # Forms clean-URL route (/forms)
├── hrms/index.html         # HRMS clean-URL route (/hrms)
├── scanduro/index.html     # Scanduro clean-URL route (/scanduro)
├── lagnora/index.html      # Lagnora clean-URL route (/lagnora)
│
├── blogs/                  # Blog system
│   ├── index.html          # Blog listing (copied to blogs.html on build)
│   ├── detail.html         # Blog detail template
│   └── <slug>/index.html   # 7 generated blog posts (clean URLs)
│
├── components/             # Reusable HTML & JS components
│   ├── footer.html         # Site-wide footer
│   ├── faq.html            # FAQ section with Ask AI integration
│   ├── related-posts.html  # Related blog posts widget
│   └── related-posts.js    # Related posts logic
│
├── scripts/                # Build & utility scripts
│   ├── build-blog-pages.js       # Generates blog post pages from data
│   ├── generate-product-pages.js # Generates product page routes
│   ├── seo-config.cjs            # SEO metadata config for all pages
│   ├── blogs-data.js             # Blog content & metadata
│   ├── sync-faq.js               # FAQ synchronisation utility
│   ├── deep-audit.mjs            # Deep site audit script
│   └── audit-responsive.mjs      # Responsive design audit
│
├── images/                 # Product & marketing images
│   ├── esyned/             # eSyneD product screenshots
│   ├── forms/              # Forms product screenshots
│   ├── hrms/               # HRMS product screenshots
│   ├── scanduro/           # Scanduro product screenshots
│   └── general/            # Shared assets (logos, hero images)
│
├── public/                 # Static assets (served as-is by Vite)
│   ├── assets/             # SVG icons, PNGs, product images (192 files)
│   ├── llms.txt            # AI/LLM crawler context file
│   ├── robots.txt          # Crawler rules (incl. AI bots)
│   ├── sitemap.xml         # XML sitemap with all pages & blog posts
│   └── _headers            # Vercel/CDN response headers
│
├── docs/                   # Internal design documentation
│   ├── DESIGN_SYSTEM.md    # Typography, colours, spacing rules
│   ├── GLOBAL_DESIGN_RULES.md # Global UI/UX constraints
│   └── AGENTS.md           # AI agent instructions
│
├── style.css               # Global stylesheet
├── main.js                 # Main JS entry — initialisation & routing
├── hero-curved-carousel.js # Homepage hero carousel animation
├── interactive-grid.js     # Interactive grid component
├── storytelling.js         # Storytelling section animations
├── storytelling-data.js    # Storytelling content data
├── product-showcase-data.js# Product showcase content data
│
├── vite.config.js          # Vite build config (multi-page setup)
├── vercel.json             # Vercel deployment & rewrite rules
├── package.json            # Dependencies & npm scripts
└── .gitignore              # Git ignore rules
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Opens a local dev server at `http://localhost:5173` with hot module replacement.

### Production Build

```bash
npm run build
```

This runs the full pipeline:

1. `build-blog-pages.js` — generates blog post pages from `blogs-data.js`
2. `generate-product-pages.js` — creates product route pages
3. File copies for clean URL routing
4. `vite build` — bundles everything into `dist/`

### Preview Production Build

```bash
npm run preview
```

Serves the `dist/` folder locally at `http://localhost:4173`.

---

## Products

| Product    | Route       | Description                                      |
| ---------- | ----------- | ------------------------------------------------ |
| **eSyneD** | `/esyned`   | AI-powered document management & vault            |
| **Forms**  | `/forms`    | Online form builder with response collection      |
| **HRMS**   | `/hrms`     | Human resource management system                  |
| **Scanduro** | `/scanduro` | AI document scanner & processor                 |
| **Lagnora** | `/lagnora`  | Workflow automation platform                     |

---

## Deployment

The site is deployed on **Vercel**. Pushing to `main` triggers an automatic deployment.

- Rewrites and headers are configured in [`vercel.json`](vercel.json).
- Static assets are served from `public/` with appropriate cache headers via [`_headers`](public/_headers).

---

## SEO & AI Visibility

The site includes structured data and AI-crawler optimisations:

- **Schema.org JSON-LD** on all pages (FAQPage, AboutPage, ContactPage, BlogPosting, BreadcrumbList)
- **Open Graph & Twitter Card** meta tags with preview images
- **Canonical URLs** on all blog detail pages
- **`robots.txt`** with rules for GPTBot, ClaudeBot, PerplexityBot, Google-Extended, and other AI crawlers
- **`llms.txt`** providing AI/LLM context about Unislate
- **`sitemap.xml`** covering all pages and blog posts
- **Ask AI integration** with pre-populated queries linking to `unislate.com`

---

## License

Proprietary — © SAGOUS B.V. All rights reserved.
