import fs from 'fs';
import path from 'path';
import { BLOG_POSTS, getRelatedPosts } from './blogs-data.js';

const footerHtml = fs.readFileSync(path.resolve('components/footer.html'), 'utf-8').trim();
const faqHtml = fs.readFileSync(path.resolve('components/faq.html'), 'utf-8').trim();

function renderCard(p) {
  return `
    <article class="blog-card-item">
      <a href="/blogs/${p.slug}/" class="blog-card" aria-label="${p.title}">
        <div class="blog-card-media">
          <img src="${p.image}" alt="${p.title}" class="blog-card-img" loading="lazy">
        </div>
        <div class="blog-card-content">
          <span class="blog-card-category">${p.category}</span>
          <h3 class="blog-card-title">${p.title}</h3>
          <p class="blog-card-description">${p.description}</p>
        </div>
      </a>
    </article>
  `;
}

function renderArticleHTML(post) {
  const sectionsHtml = post.sections.map((sec, idx) => {
    let block = `
      <div class="article-section-block">
        <h2 class="article-subheading">${sec.heading}</h2>
        <p class="article-paragraph">${sec.body}</p>
      </div>
    `;
    if (idx === 0 && post.bodyImage) {
      block += `
        <figure class="article-inline-media">
          <img src="${post.bodyImage}" alt="${post.title}" class="article-inline-img" loading="lazy" width="1600" height="902">
        </figure>
      `;
    }
    return block;
  }).join('');

  const relatedPosts = getRelatedPosts(post.slug, 3);
  const relatedPostsHtml = relatedPosts.map(renderCard).join('');

  const canonicalUrl = `https://www.unislate.com/blogs/${post.slug}/`;
  const absoluteImageUrl = post.image && post.image.startsWith('http')
    ? post.image
    : `https://www.unislate.com${post.image || '/assets/unislate-logo-orange.png'}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${post.title} — Blog | Unislate</title>
  <meta name="description" content="${post.description}">
  <link rel="canonical" href="${canonicalUrl}">
  <meta name="robots" content="index,follow">
  <link rel="icon" type="image/svg+xml" href="/assets/logo.svg">

  <!-- Open Graph -->
  <meta property="og:type" content="article">
  <meta property="og:title" content="${post.title} | Unislate">
  <meta property="og:description" content="${post.description}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="Unislate">
  <meta property="og:image" content="${absoluteImageUrl}">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${post.title} | Unislate">
  <meta name="twitter:description" content="${post.description}">
  <meta name="twitter:image" content="${absoluteImageUrl}">

  <!-- JSON-LD: BlogPosting -->
  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: absoluteImageUrl,
    url: canonicalUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl
    },
    articleSection: post.category,
    author: {
      '@type': 'Organization',
      name: 'Unislate'
    },
    publisher: {
      '@type': 'Organization',
      name: 'SAGOUS B.V.',
      url: 'https://www.unislate.com/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.unislate.com/assets/logo.svg'
      }
    }
  })}
  </script>

  <!-- JSON-LD: BreadcrumbList -->
  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.unislate.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.unislate.com/blogs' },
      { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl }
    ]
  })}
  </script>

  <!-- Fonts & Stylesheet -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css">

</head>
<body class="blog-detail-page" data-slug="${post.slug}">
  <!-- Outer Page Frame with global double-line grid system & perimeter ray -->
  <div class="page-frame" id="pageFrame">
    <!-- Global Technical Double-Line Frame System & Traveling Perimeter Rays -->
    <div class="global-frame-system" id="globalFrameSystem" aria-hidden="true">
      <!-- Left Double Guide Lines -->
      <div class="frame-line frame-line-left-outer"></div>
      <div class="frame-line frame-line-left-inner"></div>

      <!-- Right Double Guide Lines -->
      <div class="frame-line frame-line-right-inner"></div>
      <div class="frame-line frame-line-right-outer"></div>

      <!-- Bottom Frame Boundary -->
      <div class="frame-line frame-line-bottom"></div>

      <!-- Traveling Dark Metallic Perimeter Light Rays -->
      <div class="frame-perimeter-ray ray-primary" id="framePerimeterRay1"></div>
      <div class="frame-perimeter-ray ray-secondary" id="framePerimeterRay2"></div>
    </div>

    <!-- Ambient Glass Flow Behind Content -->
    <div class="ambient-glass-flow" aria-hidden="true">
      <div class="ambient-glass-orb orb-1"></div>
      <div class="ambient-glass-orb orb-2"></div>
    </div>

    <!-- ==========================================================================
         Site Navigation (Shared Unislate Header)
         ========================================================================== -->
    <header class="site-nav" id="siteNav">
      <div class="container">
        <div class="nav-inner">
          <!-- Logo -->
          <a href="/" class="nav-brand" aria-label="Unislate Home">
            <img src="/assets/logo.svg" alt="Unislate Logo" class="brand-logo-img nav-logo-light">
            <img src="/assets/logo.svg" alt="Unislate Logo" class="brand-logo-img nav-logo-dark" aria-hidden="true">
          </a>

          <!-- Center Navigation Links -->
          <nav class="nav-menu" aria-label="Primary Navigation">
            <div class="nav-item">
              <a href="/" class="nav-link">Home</a>
            </div>
            <div class="nav-item nav-item-has-dropdown" id="productNavItem">
              <a href="/#capabilities" class="nav-link" id="productNavTrigger" aria-haspopup="true" aria-expanded="false">
                Products
                <svg class="chevron-down" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M4 6l4 4 4-4" />
                </svg>
              </a>
              <div class="dropdown-menu product-mega-dropdown" role="region" aria-label="Product Menu">
                <!-- Column 1: Products -->
                <div class="mega-col mega-col-nav">
                  <div class="mega-col-header">PRODUCTS</div>
                  <div class="mega-nav-list">
                    <a href="/esyned" class="mega-nav-item active" data-product="esyned">
                      <div class="mega-nav-title">
                        <span class="product-text-roll">
                          <span class="roll-text-primary">Esyned</span>
                          <span class="roll-text-clone" aria-hidden="true">Esyned</span>
                        </span>
                      </div>
                      <div class="mega-nav-desc">Edit, translate &amp; sign PDFs online</div>
                    </a>
                    <a href="/scanduro" class="mega-nav-item" data-product="scanduro">
                      <div class="mega-nav-title">
                        <span class="product-text-roll">
                          <span class="roll-text-primary">Scanduro</span>
                          <span class="roll-text-clone" aria-hidden="true">Scanduro</span>
                        </span>
                      </div>
                      <div class="mega-nav-desc">QR solutions for businesses</div>
                    </a>
                    <a href="/hrms" class="mega-nav-item" data-product="hrms">
                      <div class="mega-nav-title">
                        <span class="product-text-roll">
                          <span class="roll-text-primary">HRMS</span>
                          <span class="roll-text-clone" aria-hidden="true">HRMS</span>
                        </span>
                      </div>
                      <div class="mega-nav-desc">Workforce management and HR operations</div>
                    </a>
                    <a href="/forms" class="mega-nav-item" data-product="forms">
                      <div class="mega-nav-title">
                        <span class="product-text-roll">
                          <span class="roll-text-primary">Forms</span>
                          <span class="roll-text-clone" aria-hidden="true">Forms</span>
                        </span>
                      </div>
                      <div class="mega-nav-desc">Dynamic surveys and forms</div>
                    </a>
                  </div>
                </div>

                <!-- Column 2: Promotional Visual Card -->
                <div class="mega-col mega-col-promo">
                  <a href="/esyned" class="mega-promo-card" id="productPromoCard" aria-label="Esyned preview">
                    <img src="/assets/esyned.png" alt="Esyned preview" class="mega-promo-img active" data-product="esyned" loading="eager">
                    <img src="/assets/scanduro.png" alt="Scanduro preview" class="mega-promo-img" data-product="scanduro" loading="lazy">
                    <img src="/assets/hrms.png" alt="HRMS preview" class="mega-promo-img" data-product="hrms" loading="lazy">
                    <img src="/assets/forms.png" alt="Forms preview" class="mega-promo-img" data-product="forms" loading="lazy">
                  </a>
                  <a href="/esyned" class="mega-promo-action" id="productPromoAction" aria-label="Explore Esyned">
                    <span id="productPromoActionText">Explore Esyned</span>
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <div class="nav-item">
              <a href="/about" class="nav-link">About us</a>
            </div>
            <div class="nav-item">
              <a href="/blogs" class="nav-link active">Blogs</a>
            </div>
          </nav>
          </nav>

          <!-- Top Right Action Button -->
          <div class="nav-actions">
            <a href="/contact" class="btn-glossy nav-btn-glossy">
              <span class="btn-glossy-bezel" aria-hidden="true"></span>
              <span class="btn-glossy-surface">
                <span class="btn-glossy-sheen" aria-hidden="true"></span>
                <span class="btn-text-roll">
                  <span class="roll-text-primary">Contact Us</span>
                  <span class="roll-text-clone" aria-hidden="true">Contact Us</span>
                </span>
              </span>
            </a>

            <!-- Mobile Hamburger Button -->
            <button class="hamburger-btn" id="hamburgerBtn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileDrawer">
              <span class="hamburger-box" aria-hidden="true">
                <span class="hamburger-line line-top"></span>
                <span class="hamburger-line line-middle"></span>
                <span class="hamburger-line line-bottom"></span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Mobile Drawer -->
    <div class="mobile-nav-drawer" id="mobileDrawer">
      <a href="/" class="mobile-nav-link">Home</a>
      <div class="mobile-nav-group" id="mobileProductsGroup">
        <button type="button" class="mobile-nav-accordion-btn" id="mobileProductsTrigger" aria-expanded="false" aria-controls="mobileProductsSubmenu">
          <span>Products</span>
          <svg class="mobile-nav-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 6l4 4 4-4"/>
          </svg>
        </button>
        <div class="mobile-submenu" id="mobileProductsSubmenu" aria-hidden="true">
          <a href="/esyned" class="mobile-submenu-link">Esyned</a>
          <a href="/scanduro" class="mobile-submenu-link">Scanduro</a>
          <a href="/hrms" class="mobile-submenu-link">HRMS</a>
          <a href="/forms" class="mobile-submenu-link">Forms</a>
        </div>
      </div>
      <a href="/about" class="mobile-nav-link">About us</a>
      <a href="/blogs" class="mobile-nav-link active">Blogs</a>
      <div style="margin-top: 16px;">
        <a href="/contact" class="btn-glossy" style="width: 100%; text-align: center;">
          <span class="btn-glossy-bezel" aria-hidden="true"></span>
          <span class="btn-glossy-surface" style="width: 100%;">
            <span class="btn-glossy-sheen" aria-hidden="true"></span>
            <span class="btn-text-roll">
              <span class="roll-text-primary">Contact Us</span>
              <span class="roll-text-clone" aria-hidden="true">Contact Us</span>
            </span>
          </span>
        </a>
      </div>
    </div>

    <!-- ==========================================================================
         Article Detail Main Content
         ========================================================================== -->
    <!-- ==========================================================================
         Article Detail Main Content
         ========================================================================== -->
    <main class="blog-main" id="articleDetailRoot">
      <!-- Section 01: Hero / Featured Article Image Banner -->
      <section class="article-hero-media-section" aria-label="Featured Article Media">
        <div class="container">
          <div class="article-featured-banner">
            <img src="${post.image}" alt="${post.title}" class="article-featured-img" width="2400" height="1309" fetchpriority="high">
          </div>
        </div>
      </section>

      <!-- Section 01 (Cont.): Back Navigation & Main Article Title -->
      <section class="article-title-section" aria-label="Article Title and Navigation">
        <div class="container">
          <div class="article-title-inner">
            <div class="article-back-wrap">
              <a href="/blogs" class="article-back-btn" aria-label="Return to all blogs">
                <svg class="article-back-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M 15.001 6.34 C 15.001 6.689 14.721 6.973 14.377 6.973 L 2.134 6.973 L 6.693 11.597 C 6.937 11.844 6.937 12.246 6.693 12.494 C 6.448 12.742 6.052 12.742 5.808 12.494 L 0.184 6.789 C 0.066 6.67 0 6.508 0 6.34 C 0 6.172 0.066 6.01 0.184 5.891 L 5.809 0.186 C 6.053 -0.062 6.449 -0.062 6.694 0.186 C 6.938 0.434 6.938 0.836 6.694 1.084 L 2.135 5.706 L 14.377 5.706 C 14.721 5.706 15.001 5.99 15.001 6.34 Z"/>
                </svg>
                <span>Back</span>
              </a>
            </div>
            <h1 class="article-headline">${post.title}</h1>
          </div>
        </div>
      </section>

      <!-- Section 02, 03, 04, 05: Article Content, Inline Media, Metadata & Social Sharing -->
      <section class="article-body-section" aria-label="Article Content and Details">
        <div class="container">
          <div class="article-layout-grid">
            <!-- Left Column: Reading Content & Inline Media -->
            <article class="article-reading-column">
              ${sectionsHtml}
            </article>

            <!-- Right Column: Metadata & Social Sharing Sidebar -->
            <aside class="article-sidebar" aria-label="Article Metadata and Sharing">
              <div class="article-sidebar-sticky">
                <!-- Metadata Group 1: Written by -->
                <div class="article-sidebar-group">
                  <span class="article-sidebar-label">Written by</span>
                  <div class="article-sidebar-value">${post.author}</div>
                </div>

                <!-- Metadata Group 2: Category -->
                <div class="article-sidebar-group">
                  <span class="article-sidebar-label">Category</span>
                  <div class="article-sidebar-value">${post.category}</div>
                </div>

                <!-- Metadata Group 3: Date -->
                <div class="article-sidebar-group">
                  <span class="article-sidebar-label">Date</span>
                  <div class="article-sidebar-value">${post.date}</div>
                </div>

                <!-- Metadata Group 4: Social Sharing -->
                <div class="article-sidebar-group article-share-group">
                  <span class="article-sidebar-label">Share this article</span>
                  <div class="article-share-buttons" role="group" aria-label="Social sharing links">
                    <!-- Facebook -->
                    <a href="#" class="article-share-btn" id="shareFacebookBtn" target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" title="Share on Facebook">
                      <svg width="20" height="20" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="128" cy="128" r="96"/>
                        <path d="M168,88H152a23.9,23.9,0,0,0-24,24V224"/>
                        <line x1="96" y1="144" x2="160" y2="144"/>
                      </svg>
                    </a>
                    <!-- Twitter / X -->
                    <a href="#" class="article-share-btn" id="shareTwitterBtn" target="_blank" rel="noopener noreferrer" aria-label="Share on X" title="Share on X">
                      <svg width="20" height="20" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M128,88c0-22,18.5-40.3,40.5-40a40,40,0,0,1,36.2,24H240l-32.3,32.3A127.9,127.9,0,0,1,80,224c-32,0-40-12-40-12s32-12,48-36c0,0-64-32-48-120,0,0,40,40,88,48Z"/>
                      </svg>
                    </a>
                    <!-- LinkedIn -->
                    <a href="#" class="article-share-btn" id="shareLinkedInBtn" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" title="Share on LinkedIn">
                      <svg width="20" height="20" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <rect x="36" y="36" width="184" height="184" rx="8"/>
                        <line x1="120" y1="112" x2="120" y2="176"/>
                        <path d="M120,140a28,28,0,0,1,56,0v36"/>
                        <line x1="88" y1="112" x2="88" y2="176"/>
                        <circle cx="88" cy="80" r="10" fill="currentColor"/>
                      </svg>
                    </a>
                    <!-- Copy Link Button -->
                    <button type="button" class="article-share-btn" id="shareCopyBtn" aria-label="Copy article link" title="Copy article link">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <!-- Toast Notification for Link Copying -->
      <div class="share-toast" id="shareToast" role="status" aria-live="polite">
        Article link copied to clipboard!
      </div>

      <!-- Global FAQ Section (Exact 1:1 Reusable Canonical Component) -->
      ${faqHtml}

      <!-- Section 06: Related Posts Section -->
      <section class="related-posts-section" aria-label="Related Posts">
        <div class="container">
          <div class="blog-grid-container">
            <div class="related-posts-header">
              <h2 class="related-posts-title">Related posts</h2>
              <a href="/blogs" class="related-posts-all-link">
                <span>Read all blogs</span>
                <svg class="related-posts-arrow" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M 0.999 9.66 C 0.999 9.311 1.279 9.027 1.623 9.027 L 13.866 9.027 L 9.307 4.403 C 9.063 4.156 9.063 3.754 9.307 3.506 C 9.552 3.258 9.948 3.258 10.192 3.506 L 15.816 9.211 C 15.934 9.33 16 9.492 16 9.66 C 16 9.828 15.934 9.99 15.816 10.109 L 10.191 15.814 C 9.947 16.062 9.551 16.062 9.306 15.814 C 9.062 15.566 9.062 15.164 9.306 14.916 L 13.865 10.294 L 1.623 10.294 C 1.279 10.294 0.999 10.01 0.999 9.66 Z"/>
                </svg>
              </a>
            </div>
            <div class="blog-grid" id="relatedPostsGrid">
              ${relatedPostsHtml}
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Global Master Dark Footer (Exact 1:1 with components/footer.html) -->
    ${footerHtml}
  </div>

  <!-- Consolidated Main Script -->
  <script type="module" src="/main.js"></script>
</body>
</html>`;
}

// Generate each article's directory & index.html
BLOG_POSTS.forEach(post => {
  const dir = path.resolve(`blogs/${post.slug}`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), renderArticleHTML(post), 'utf-8');
  console.log(`Generated blogs/${post.slug}/index.html`);
});

// Also create a dynamic fallback detail.html
const fallbackPost = BLOG_POSTS[0];
fs.writeFileSync(path.resolve('blogs/detail.html'), renderArticleHTML(fallbackPost), 'utf-8');
console.log('Generated blogs/detail.html fallback');
