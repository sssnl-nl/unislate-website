// scripts/audit-responsive.mjs
// Automates responsive audit across all viewports and pages using Chrome DevTools Protocol

const VIEWPORTS = [
  { name: 'Mobile-320', width: 320, height: 640 },
  { name: 'Mobile-375', width: 375, height: 667 },
  { name: 'Mobile-430', width: 430, height: 932 },
  { name: 'Phablet-600', width: 600, height: 960 },
  { name: 'Tablet-768', width: 768, height: 1024 },
  { name: 'Tablet-900', width: 900, height: 1200 },
  { name: 'Desktop-1024', width: 1024, height: 768 },
  { name: 'Desktop-1280', width: 1280, height: 800 },
  { name: 'Desktop-1440', width: 1440, height: 900 },
  { name: 'Desktop-1920', width: 1920, height: 1080 },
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
  { name: 'Blog Detail', path: '/blogs/ai-payroll-compliance-future/index.html' },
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

async function runAudit() {
  console.log('--- STARTING RESPONSIVE AUDIT ---');
  const tab = await getNewTab();
  const cdp = new CDPClient(tab.webSocketDebuggerUrl);
  await cdp.connect();

  await cdp.send('Page.enable');
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');

  const report = {};

  for (const page of PAGES) {
    report[page.name] = {};
    const url = `http://localhost:5173${page.path}`;
    console.log(`\nAuditing page: ${page.name} (${page.path})`);

    // Navigate
    await cdp.send('Page.navigate', { url });
    await new Promise(r => setTimeout(r, 1200));

    for (const vp of VIEWPORTS) {
      // Set viewport
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.width < 1024,
      });

      await new Promise(r => setTimeout(r, 300));

      // Evaluate page in viewport
      const evalRes = await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          const docEl = document.documentElement;
          const body = document.body;
          const winW = window.innerWidth;
          const scrollW = docEl.scrollWidth;
          const hasOverflow = scrollW > winW + 1;

          // Find overflowing elements
          const overflowing = [];
          if (hasOverflow) {
            const allElements = document.querySelectorAll('body *');
            for (const el of allElements) {
              const rect = el.getBoundingClientRect();
              if (rect.right > winW + 1.5 || rect.left < -1.5) {
                // Ignore elements hidden or zero size
                if (rect.width > 0 && rect.height > 0 && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden') {
                  const tag = el.tagName.toLowerCase();
                  const cls = el.className && typeof el.className === 'string' ? el.className.split(' ').slice(0, 3).join('.') : '';
                  const id = el.id ? '#' + el.id : '';
                  overflowing.push({
                    selector: tag + (id || (cls ? '.' + cls : '')),
                    right: Math.round(rect.right),
                    left: Math.round(rect.left),
                    width: Math.round(rect.width),
                    maxAllowed: winW
                  });
                }
              }
            }
          }

          // Check heading font sizes on mobile
          const headings = [];
          if (winW <= 480) {
            const hElements = document.querySelectorAll('h1, h2, .hero-headline, .section-title');
            for (const h of hElements) {
              const style = window.getComputedStyle(h);
              const fontSize = parseFloat(style.fontSize);
              if (fontSize > 46) {
                const tag = h.tagName.toLowerCase();
                const cls = h.className && typeof h.className === 'string' ? h.className.split(' ').slice(0, 2).join('.') : '';
                headings.push({
                  selector: tag + (cls ? '.' + cls : ''),
                  fontSize: Math.round(fontSize) + 'px',
                  text: (h.innerText || '').substring(0, 30).trim()
                });
              }
            }
          }

          // Check for horizontal margin / padding anomalies on .container
          const containers = [];
          const containerEls = document.querySelectorAll('.container');
          for (const c of containerEls) {
            const style = window.getComputedStyle(c);
            const padLeft = parseFloat(style.paddingLeft);
            const padRight = parseFloat(style.paddingRight);
            const maxW = style.maxWidth;
            if (winW <= 768 && (padLeft > 32 || padRight > 32)) {
              containers.push({
                issue: 'Container padding too large on mobile (' + padLeft + 'px)',
                maxW
              });
            }
          }

          return {
            windowWidth: winW,
            scrollWidth: scrollW,
            hasOverflow,
            overflowCount: overflowing.length,
            overflowing: overflowing.slice(0, 6), // top 6 offenders
            oversizedHeadings: headings,
            containerIssues: containers
          };
        })()`,
        returnByValue: true
      });

      const metrics = evalRes.result?.value;
      report[page.name][vp.name] = metrics;

      if (metrics.hasOverflow) {
        console.log(`  [OVERFLOW] ${vp.name} (${vp.width}px): scrollWidth=${metrics.scrollWidth}px (overflow by ${metrics.scrollWidth - vp.width}px)`);
        for (const item of metrics.overflowing) {
          console.log(`    -> ${item.selector}: right=${item.right}px, left=${item.left}px, width=${item.width}px`);
        }
      } else {
        // console.log(`  [OK] ${vp.name}`);
      }

      if (metrics.oversizedHeadings && metrics.oversizedHeadings.length > 0) {
        console.log(`  [OVERSIZED HEADINGS] on ${vp.name}:`);
        for (const h of metrics.oversizedHeadings) {
          console.log(`    -> ${h.selector}: ${h.fontSize} ("${h.text}")`);
        }
      }
    }
  }

  await cdp.close();
  await closeTab(tab.id);

  console.log('\n--- AUDIT COMPLETE ---');
}

runAudit().catch(console.error);
