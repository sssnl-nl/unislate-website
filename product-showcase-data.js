/**
 * Unislate 4-Product Showcase Data
 * Reference: 2-column, 2-row editorial grid inspired by Nolan layout
 */
export const showcaseProductsData = [
  {
    id: 'hrms',
    name: 'HRMS',
    category: 'Workforce Management',
    image: '/assets/hrms_showcase.jpg',
    link: '/hrms',
    alt: 'Unislate HRMS platform preview'
  },
  {
    id: 'lagnora',
    name: 'Lagnora',
    category: 'Family-Connected Matrimony',
    image: '/assets/lagnora_showcase.jpg',
    link: '/lagnora',
    alt: 'Unislate Lagnora platform preview'
  },
  {
    id: 'forms',
    name: 'Forms',
    category: 'Dynamic Surveys & Forms',
    image: '/assets/forms_showcase.jpg',
    link: '/forms',
    alt: 'Unislate Forms platform preview'
  },
  {
    id: 'scanduro',
    name: 'Scanduro',
    category: 'QR Solutions for Business',
    image: '/assets/scanduro_showcase.jpg',
    link: '/scanduro',
    alt: 'Unislate Scanduro platform preview'
  }
];

export function renderShowcaseCards(containerId = 'productShowcaseGrid') {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = showcaseProductsData.map(product => `
    <article class="product-showcase-item">
      <a href="${product.link}" class="product-showcase-card" aria-label="Explore ${product.name} — ${product.category}">
        <div class="product-card-visual">
          <img src="${product.image}" alt="${product.alt}" class="product-card-img" loading="lazy" width="1024" height="834">
        </div>
        <div class="product-card-meta">
          <h3 class="product-card-name">${product.name}</h3>
          <span class="product-card-category">${product.category}</span>
        </div>
      </a>
    </article>
  `).join('');
}
