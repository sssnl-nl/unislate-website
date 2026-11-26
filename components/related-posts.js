import { BLOG_POSTS } from '../scripts/blogs-data.js';

export const PRODUCT_RELATED_POSTS_MAP = {
  hrms: [
    'growing-teams-need-workflows-built-for-flexibility',
    'better-systems-reduce-delays-across-daily-operations',
    'unified-workflows-help-teams-move-faster-together'
  ],
  forms: [
    'smart-automation-keeps-every-process-simple-and-scalable',
    'how-to-design-scalable-multi-step-workflows-across-your-organization',
    'connected-processes-become-difficult-without-clear-systems'
  ],
  scanduro: [
    'complex-workflows-need-structure-to-remain-fast',
    'connected-processes-become-difficult-without-clear-systems',
    'better-systems-reduce-delays-across-daily-operations'
  ],
  lagnora: [
    'growing-teams-need-workflows-built-for-flexibility',
    'how-to-design-scalable-multi-step-workflows-across-your-organization',
    'connected-processes-become-difficult-without-clear-systems'
  ],
  esyned: [
    'unified-workflows-help-teams-move-faster-together',
    'smart-automation-keeps-every-process-simple-and-scalable',
    'how-to-design-scalable-multi-step-workflows-across-your-organization'
  ]
};

export function getRelatedPostsForProduct(productId) {
  const slugs = PRODUCT_RELATED_POSTS_MAP[productId] || [
    'growing-teams-need-workflows-built-for-flexibility',
    'how-to-design-scalable-multi-step-workflows-across-your-organization',
    'connected-processes-become-difficult-without-clear-systems'
  ];
  return slugs
    .map(slug => BLOG_POSTS.find(p => p.slug === slug))
    .filter(Boolean);
}

export function renderBlogCard(post) {
  return `            <article class="blog-card-item">
              <a href="/blogs/${post.slug}/" class="blog-card" aria-label="${post.title}">
                <div class="blog-card-media">
                  <img src="${post.image}" alt="${post.title}" class="blog-card-img" loading="lazy">
                </div>
                <div class="blog-card-content">
                  <span class="blog-card-category">${post.category}</span>
                  <h3 class="blog-card-title">${post.title}</h3>
                  <p class="blog-card-description">${post.description}</p>
                </div>
              </a>
            </article>`;
}

export function renderRelatedPostsSection(productId) {
  const posts = getRelatedPostsForProduct(productId);
  const cardsHtml = posts.map(renderBlogCard).join('\n');

  return `      <!-- ==========================================================================
           Related Posts Section
           ========================================================================== -->
      <section class="related-posts-section" id="relatedPosts" data-theme="light" aria-label="Related Posts">
        <div class="container">
          <div class="blog-grid-container">
            <div class="related-posts-header">
              <h2 class="related-posts-title">Related posts</h2>
              <a href="/blogs" class="related-posts-all-link">
                <span>READ ALL BLOGS</span>
                <svg class="related-posts-arrow" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M 0.999 9.66 C 0.999 9.311 1.279 9.027 1.623 9.027 L 13.866 9.027 L 9.307 4.403 C 9.063 4.156 9.063 3.754 9.307 3.506 C 9.552 3.258 9.948 3.258 10.192 3.506 L 15.816 9.211 C 15.934 9.33 16 9.492 16 9.66 C 16 9.828 15.934 9.99 15.816 10.109 L 10.191 15.814 C 9.947 16.062 9.551 16.062 9.306 15.814 C 9.062 15.566 9.062 15.164 9.306 14.916 L 13.865 10.294 L 1.623 10.294 C 1.279 10.294 0.999 10.01 0.999 9.66 Z"/>
                </svg>
              </a>
            </div>
            <div class="blog-grid" id="relatedPostsGrid">
${cardsHtml}
            </div>
          </div>
        </div>
      </section>`;
}
