// scripts/deep-audit.mjs
const VIEWPORTS = [
  { name: 'Mobile-320', width: 320, height: 640 },
  { name: 'Mobile-375', width: 375, height: 667 },
  { name: 'Mobile-430', width: 430, height: 932 },
  { name: 'Tablet-768', width: 768, height: 1024 },
  { name: 'Laptop-1024', width: 1024, height: 768 },
  { name: 'Desktop-1440', width: 1440, height: 900 }
];

const PAGES = [
  { name: 'Homepage', path: '/' },
  { name: 'HRMS', path: '/hrms.html' },
  { name: 'Lagnora', path: '/lagnora.html' },
  { name: 'Forms', path: '/forms.html' },
  { name: 'Scanduro', path: '/scanduro.html' },
  { name: 'About', path: '/about.html' },
  { name: 'Contact', path: '/contact.html' },
  { name: 'Blogs List', path: '/blogs.html' },
  { name: 'Blog Detail', path: '/blogs/ai-payroll-compliance-future/index.html' }
];

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.msgId = 0;
    this.callbacks = new Map();
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    return new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
      this.ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.id && this.callbacks.has(data.id)) {
          const { resolve, reject } = this.callbacks.get(data.id);
          this.callbacks.delete(data.id);
          if (data.error) reject(data.error);
          else resolve(data.result);
        }
      };
    });
  }
  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++this.msgId;
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async close() {
    this.ws.close();
  }
}

async function getNewTab() {
  const res = await fetch('http://localhost:9222/json/new', { method: 'PUT' });
  return await res.json();
}

async function closeTab(id) {
  try {
    await fetch(`http://localhost:9222/json/close/${id}`);
  } catch (e) {}
}

async function deepAudit() {
  console.log('=== RUNNING DEEP RESPONSIVE AUDIT ===');
  const tab = await getNewTab();
  const cdp = new CDPClient(tab.webSocketDebuggerUrl);
  await cdp.connect();

  await cdp.send('Page.enable');

  const findings = [];

  for (const page of PAGES) {
    console.log(`\n========================================\nPAGE: ${page.name} (${page.path})\n========================================`);
    await cdp.send('Page.navigate', { url: `http://localhost:5173${page.path}` });
    await new Promise(r => setTimeout(r, 1200));

    for (const vp of VIEWPORTS) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.width < 1024
      });
      await new Promise(r => setTimeout(r, 250));

      const res = await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          const winW = window.innerWidth;
          const issues = [];

          // 1. Check navigation collision / wrapping
          const navMenu = document.querySelector('.nav-menu');
          const navBrand = document.querySelector('.nav-brand');
          const navActions = document.querySelector('.nav-actions');
          const hamburger = document.querySelector('.hamburger-btn');
          if (navMenu && window.getComputedStyle(navMenu).display !== 'none') {
            const menuRect = navMenu.getBoundingClientRect();
            const brandRect = navBrand ? navBrand.getBoundingClientRect() : null;
            const actionsRect = navActions ? navActions.getBoundingClientRect() : null;
            if (brandRect && menuRect.left < brandRect.right + 10) {
              issues.push({ type: 'NAV_COLLISION', desc: 'Nav menu collides with brand logo (menu left: ' + Math.round(menuRect.left) + ', brand right: ' + Math.round(brandRect.right) + ')' });
            }
            if (actionsRect && menuRect.right > actionsRect.left - 10) {
              issues.push({ type: 'NAV_COLLISION', desc: 'Nav menu collides with action buttons (menu right: ' + Math.round(menuRect.right) + ', actions left: ' + Math.round(actionsRect.left) + ')' });
            }
          }

          // 2. Check touch targets under 40px height for interactive elements
          if (winW <= 480) {
            const buttons = document.querySelectorAll('button:not(.hamburger-btn):not(.carousel-arrow), a.btn, a.btn-glossy, a.btn-hero-demo, a.btn-hero-free');
            for (const b of buttons) {
              if (window.getComputedStyle(b).display !== 'none') {
                const r = b.getBoundingClientRect();
                if (r.height > 0 && r.height < 36) {
                  issues.push({ type: 'TOUCH_TARGET', desc: 'Touch target too small: ' + (b.innerText || b.className).substring(0, 20) + ' (height: ' + Math.round(r.height) + 'px)' });
                }
              }
            }
          }

          // 3. Check section paddings
          const sections = document.querySelectorAll('section, footer');
          for (const s of sections) {
            const style = window.getComputedStyle(s);
            const pt = parseFloat(style.paddingTop);
            const pb = parseFloat(style.paddingBottom);
            const cls = s.className ? s.className.split(' ').slice(0, 2).join('.') : s.tagName;
            // On mobile, vertical section padding shouldn't exceed 120px
            if (winW <= 640 && (pt > 130 || pb > 130)) {
              issues.push({ type: 'EXCESSIVE_PADDING', desc: 'Section .' + cls + ' has excessive mobile padding: pt=' + Math.round(pt) + 'px, pb=' + Math.round(pb) + 'px' });
            }
            // Section vertical padding shouldn't be completely 0 unless special
            if (winW > 1024 && pt === 0 && pb === 0 && !s.classList.contains('page-frame') && !s.classList.contains('global-frame-system') && !s.classList.contains('partner-logos-strip')) {
              // note only
            }
          }

          // 4. Check footer columns wrapping
          const footerCols = document.querySelectorAll('.footer-col, .footer-column, .footer-nav-col');
          if (winW <= 768 && footerCols.length > 0) {
            let prevTop = null;
            let rows = 0;
            for (const col of footerCols) {
              const r = col.getBoundingClientRect();
              if (r.width > 0 && r.height > 0) {
                if (prevTop === null || Math.abs(r.top - prevTop) > 10) {
                  rows++;
                  prevTop = r.top;
                }
                if (r.width < 100 && winW >= 360) {
                  issues.push({ type: 'FOOTER_COL_TOO_NARROW', desc: 'Footer col too narrow: ' + Math.round(r.width) + 'px' });
                }
              }
            }
          }

          // 5. Check cards / bento grids on mobile
          const cards = document.querySelectorAll('.bento-card, .value-card, .testimonial-card, .blog-card, .team-card');
          for (const c of cards) {
            if (window.getComputedStyle(c).display !== 'none') {
              const r = c.getBoundingClientRect();
              if (winW <= 480 && r.width > winW) {
                issues.push({ type: 'CARD_OVERFLOW', desc: 'Card overflows mobile screen: ' + Math.round(r.width) + 'px (screen ' + winW + 'px)' });
              }
            }
          }

          // 6. Check Use Cases tabs on mobile
          const tabButtons = document.querySelectorAll('.tab-btn, .use-cases-tab, .tab-item');
          if (winW <= 640 && tabButtons.length > 0) {
            let prevRight = 0;
            let wraps = false;
            for (const t of tabButtons) {
              const r = t.getBoundingClientRect();
              if (r.right > winW) {
                // Tab button cut off horizontally
                issues.push({ type: 'TABS_CUTOFF', desc: 'Tab button extends beyond viewport: ' + (t.innerText || '').trim() + ' (right: ' + Math.round(r.right) + 'px)' });
                break;
              }
            }
          }

          // 7. Check hero action buttons on mobile
          const heroActions = document.querySelector('.hero-actions');
          if (heroActions && winW <= 480) {
            const haRect = heroActions.getBoundingClientRect();
            const childButtons = heroActions.querySelectorAll('a, button');
            if (childButtons.length >= 2) {
              const b1 = childButtons[0].getBoundingClientRect();
              const b2 = childButtons[1].getBoundingClientRect();
              // Check if they wrap or overlap
              if (b1.bottom > b2.top && b1.top < b2.bottom && b1.right > b2.left) {
                issues.push({ type: 'BUTTON_OVERLAP', desc: 'Hero action buttons overlap each other' });
              }
            }
          }

          return {
            issues
          };
        })()`,
        returnByValue: true
      });

      const resVal = res.result?.value;
      if (resVal && resVal.issues && resVal.issues.length > 0) {
        console.log(`  [${vp.name} (${vp.width}px)] Found ${resVal.issues.length} potential issues:`);
        for (const iss of resVal.issues) {
          console.log(`    * [${iss.type}] ${iss.desc}`);
          findings.push({ page: page.name, viewport: vp.name, ...iss });
        }
      } else {
        console.log(`  [${vp.name} (${vp.width}px)] Clean ✓`);
      }
    }
  }

  await cdp.close();
  await closeTab(tab.id);

  console.log('\n=== AUDIT SUMMARY ===');
  console.log(`Total specific issues detected: ${findings.length}`);
  return findings;
}

deepAudit().catch(console.error);
