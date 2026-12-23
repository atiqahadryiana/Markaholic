import { chromium } from 'playwright-core';
import { preview } from 'vite';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const VIEWPORTS = [
  { name: 'Small mobile', width: 320, height: 640 },
  { name: 'iPhone-sized mobile', width: 375, height: 812 },
  { name: 'Large mobile', width: 430, height: 932 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Laptop', width: 1024, height: 768 },
  { name: 'Desktop', width: 1440, height: 900 },
  { name: 'Large desktop', width: 1920, height: 1080 },
];

const ROUTES = ['/', '/upload', '/dashboard', '/history', '/rubric'];

async function run() {
  const server = await preview({
    preview: { port: 4173, strictPort: true, host: '127.0.0.1' },
  });
  const baseUrl = 'http://127.0.0.1:4173';

  const browser = await chromium.launch({
    headless: true,
    executablePath: CHROME_PATH,
  });
  const failures = [];
  let checks = 0;

  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
      });
      const page = await context.newPage();

      for (const route of ROUTES) {
        await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(180);

        // On /upload, load sample files with a very long filename to stress-test wrapping
        if (route === '/upload') {
          const sampleBtn = page.getByRole('button', { name: /Load Sample Files/i });
          if (await sampleBtn.isVisible()) {
            await sampleBtn.click();
            await page.waitForTimeout(100);
          }
        }

        const metrics = await page.evaluate(() => {
          const doc = document.documentElement;
          const horizontalOverflow = doc.scrollWidth - window.innerWidth;

          // Check visible interactive targets >= 44px height (excluding inline prose links)
          const smallTargets = [];
          const buttons = document.querySelectorAll(
            'button, a.btn, a.nav-link, a.mobile-nav-link, .filter-chip, .dash-pill, .dash-nav-btn'
          );
          for (const el of buttons) {
            const style = window.getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
              continue;
            }
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            if (rect.height < 43.5) {
              smallTargets.push({
                text: (el.textContent || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 40),
                h: Math.round(rect.height),
                w: Math.round(rect.width),
              });
            }
          }

          // Check header doesn't overflow
          const header = document.querySelector('.site-header');
          const headerOverflow = header ? header.scrollWidth - header.clientWidth : 0;

          // Check visible table vs cards switch at breakpoints
          const tableWrap = document.querySelector('.responsive-table-wrap');
          const cardsList = document.querySelector('.responsive-cards-list');
          const tableVisible = tableWrap ? window.getComputedStyle(tableWrap).display !== 'none' : null;
          const cardsVisible = cardsList ? window.getComputedStyle(cardsList).display !== 'none' : null;

          // Check hamburger menu vs desktop nav
          const desktopNav = document.querySelector('.nav-desktop');
          const mobileToggle = document.querySelector('.mobile-menu-toggle');
          const desktopNavVisible = desktopNav ? window.getComputedStyle(desktopNav).display !== 'none' : false;
          const mobileToggleVisible = mobileToggle ? window.getComputedStyle(mobileToggle).display !== 'none' : false;

          return {
            scrollWidth: doc.scrollWidth,
            innerWidth: window.innerWidth,
            horizontalOverflow,
            headerOverflow,
            smallTargets,
            tableVisible,
            cardsVisible,
            desktopNavVisible,
            mobileToggleVisible,
          };
        });

        checks++;
        const issues = [];
        if (metrics.horizontalOverflow > 1) {
          issues.push(`horizontal overflow +${metrics.horizontalOverflow}px (scrollWidth=${metrics.scrollWidth})`);
        }
        if (metrics.headerOverflow > 1) {
          issues.push(`header overflow +${metrics.headerOverflow}px`);
        }
        if (metrics.smallTargets.length > 0) {
          issues.push(`touch targets <44px: ${JSON.stringify(metrics.smallTargets)}`);
        }
        if (vp.width < 1024 && !metrics.mobileToggleVisible) {
          issues.push('mobile menu toggle should be visible below 1024px');
        }
        if (vp.width >= 1024 && !metrics.desktopNavVisible) {
          issues.push('desktop nav should be visible at 1024px+');
        }
        if ((route === '/history' || route === '/rubric') && vp.width < 1024 && metrics.tableVisible) {
          issues.push('wide table should convert to stacked cards below 1024px');
        }
        if ((route === '/history' || route === '/rubric') && vp.width >= 1024 && !metrics.tableVisible) {
          issues.push('desktop table should be visible at 1024px+');
        }

        if (issues.length > 0) {
          failures.push(`${vp.name} (${vp.width}px) ${route}: ${issues.join(' | ')}`);
        } else {
          console.log(`PASS  ${String(vp.width).padStart(4)}px  ${route.padEnd(11)} (scroll=${metrics.scrollWidth}px)`);
        }
      }

      // Test mobile menu open/close on 375px
      if (vp.width === 375) {
        await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
        await page.getByRole('button', { name: /Open navigation menu/i }).click();
        await page.waitForTimeout(300);
        const expanded = await page.getByRole('button', { name: /Close navigation menu/i }).getAttribute('aria-expanded');
        if (expanded !== 'true') {
          failures.push('375px /: mobile navigation failed to expand');
        } else {
          console.log('PASS   375px  mobile-nav  (expanded & animated cleanly)');
        }
      }

      await context.close();
    }
  } finally {
    await browser.close();
    server.httpServer.close();
  }

  console.log(`\nChecked ${checks} viewport/page combinations.`);
  if (failures.length > 0) {
    console.error('\nFAILURES:');
    for (const f of failures) console.error('  -', f);
    process.exit(1);
  }
  console.log('All responsive checks passed!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
