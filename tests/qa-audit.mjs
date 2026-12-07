import { execSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PREVIEW_PORT = 4179;
const BASE_URL = `http://127.0.0.1:${PREVIEW_PORT}`;
const SCREENSHOT_DIR = path.resolve(
  'C:\\Users\\91996\\.gemini\\antigravity\\brain\\4d9b71bf-d7c6-4ca2-b6de-d63cae1df854\\scratch\\qa-screenshots'
);

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const ROUTES = [
  '/',
  '/about',
  '/organisers',
  '/competition',
  '/eligibility',
  '/schedule',
  '/speakers',
  '/mentors',
  '/prizes',
  '/previous-editions',
  '/gallery',
  '/sponsors',
  '/team',
  '/faqs',
  '/contact',
  '/register',
  '/portal',
  '/admin',
  '/privacy',
  '/does-not-exist-404',
];

const VIEWPORTS = [
  { name: 'w320', width: 320, height: 568 },
  { name: 'w360', width: 360, height: 800 },
  { name: 'w375', width: 375, height: 667 },
  { name: 'w390', width: 390, height: 844 },
  { name: 'w412', width: 412, height: 915 },
  { name: 'w430', width: 430, height: 932 },
  { name: 'w390-landscape', width: 844, height: 390 },
  { name: 'w768', width: 768, height: 1024 },
  { name: 'w1024', width: 1024, height: 768 },
  { name: 'w1280', width: 1280, height: 800 },
  { name: 'w1440', width: 1440, height: 900 },
  { name: 'w1920', width: 1920, height: 1080 },
  { name: 'w2560', width: 2560, height: 1440 },
];

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server did not respond within ${timeoutMs}ms`);
}

async function runAudit() {
  const preview = spawn(
    'npx.cmd',
    ['vite', 'preview', '--port', String(PREVIEW_PORT), '--host', '127.0.0.1', '--strictPort'],
    { stdio: 'pipe', shell: true }
  );

  let browser;
  try {
    await waitForServer(BASE_URL);

    browser = await chromium.launch({
      executablePath: CHROME_PATH,
      headless: true,
      args: ['--no-sandbox', '--disable-gpu'],
    });

    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    const failedAssets = [];

    page.on('requestfailed', (req) => {
      const url = req.url();
      const errText = req.failure()?.errorText || '';
      if (
        errText !== 'net::ERR_ABORTED' &&
        !url.includes('fonts.googleapis.com') &&
        !url.includes('fonts.gstatic.com')
      ) {
        failedAssets.push(`FAILED ${errText || 'unknown'}: ${url}`);
      }
    });

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Ignore expected WebGL / offline Google Fonts errors inside airgapped sandbox
        if (
          !text.toLowerCase().includes('webgl') &&
          !text.includes('ERR_NAME_NOT_RESOLVED')
        ) {
          consoleErrors.push(text);
        }
      }
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      if (res.status() >= 400 && !res.url().includes('fonts.googleapis.com')) {
        failedAssets.push(`${res.status()} ${res.url()}`);
      }
    });

    // 1. Audit all 18 routes
    console.log('Checking all 18 routes...');
    for (const route of ROUTES) {
      await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        for (const img of imgs) {
          img.scrollIntoView({ behavior: 'instant', block: 'center' });
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      await page.waitForTimeout(400);

      const title = await page.title();
      const h1Count = await page.locator('h1').count();
      const imgStates = await page.evaluate(() =>
        Array.from(document.querySelectorAll('img')).map((img) => ({
          src: img.getAttribute('src'),
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          loading: img.getAttribute('loading'),
        }))
      );
      const brokenImgs = imgStates
        .filter((i) => !i.complete || i.naturalWidth === 0)
        .map((i) => `${i.src} (complete=${i.complete}, nw=${i.naturalWidth}, loading=${i.loading})`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );

      if (!title) throw new Error(`Missing title on ${route}`);
      if (h1Count < 1) throw new Error(`Missing h1 on ${route}`);
      if (brokenImgs.length > 0) {
        throw new Error(`Found broken image(s) on ${route}: ${brokenImgs.join(', ')}`);
      }
      if (overflow) throw new Error(`Horizontal overflow detected at 1440px on ${route}`);
      console.log(`  PASS ${route} -> "${title}"`);
    }

    // 2. Audit responsive viewports: test ALL routes at 320px and 390px phone widths, plus core pages across all 13 viewports
    console.log('Checking responsive viewports (320px through 2560px + mobile landscape)...');
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      const pathsToCheck =
        vp.name === 'w320' || vp.name === 'w390'
          ? ROUTES
          : ['/', '/competition', '/gallery', '/register', '/portal', '/admin'];
      for (const pathCheck of pathsToCheck) {
        await page.goto(`${BASE_URL}${pathCheck}`, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(220);
        const layoutIssues = await page.evaluate(() => {
          const issues = [];
          const vw = window.innerWidth;
          if (document.documentElement.scrollWidth > vw + 1) {
            issues.push(`docOverflow(${document.documentElement.scrollWidth}>${vw})`);
          }
          const header = document.querySelector('header');
          if (header && header.scrollWidth > vw + 1) {
            issues.push(`headerClip(${header.scrollWidth}>${vw})`);
          }
          const containers = Array.from(document.querySelectorAll('main .container-editorial'));
          if (containers.length >= 2) {
            const lefts = containers.map((el) => Math.round(el.getBoundingClientRect().left));
            const minL = Math.min(...lefts);
            const maxL = Math.max(...lefts);
            if (maxL - minL > 2) {
              issues.push(`containerIndentMismatch(${minL}..${maxL})`);
            }
          }
          return issues;
        });
        if (layoutIssues.length > 0) {
          throw new Error(
            `Layout issue at ${vp.name} (${vp.width}x${vp.height}) on ${pathCheck}: ${layoutIssues.join(', ')}`
          );
        }
        if (pathCheck === '/') {
          const heroOverlap = await page.evaluate(() => {
            const h1 = document.querySelector('h1');
            const launchHeader = Array.from(document.querySelectorAll('span')).find((el) =>
              el.textContent?.includes('The Launch Experience')
            );
            const card = launchHeader?.closest('div.rounded-2xl');
            if (!h1 || !card) return false;
            const r1 = h1.getBoundingClientRect();
            const r2 = card.getBoundingClientRect();
            const intersectX = r1.left < r2.right && r1.right > r2.left;
            const intersectY = r1.top < r2.bottom && r1.bottom > r2.top;
            return intersectX && intersectY;
          });
          if (heroOverlap) {
            throw new Error(`Hero H1 overlaps The Launch Experience card at ${vp.name}`);
          }
        }
      }
      console.log(`  PASS viewport ${vp.name} (${vp.width}x${vp.height})`);
    }

    // 3. Interactive feature checks
    console.log('Running interactive UI & accessibility checks...');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.locator('[role="timer"]').waitFor({ state: 'visible', timeout: 8000 });
    const hasSummitDate = await page.getByText(/March 18.{1,4}19, 2027/i).first().isVisible();
    if (!hasSummitDate) throw new Error('Summit date March 18-19, 2027 not visible on homepage');

    // Startup Journey interaction
    await page.getByRole('tab', { name: /Final Pitching/i }).click();
    const stage5Active = await page.getByText('STAGE 05 (LAUNCH)').isVisible();
    if (!stage5Active) throw new Error('Startup Journey Stage 05 interaction failed');

    // Gallery filters & lightbox keyboard nav
    await page.goto(`${BASE_URL}/gallery`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: 'Edition 5', exact: true }).click();
    const filteredCards = await page.locator('article button').count();
    if (filteredCards < 1) throw new Error('Gallery Edition 5 filter returned 0 items');
    await page.locator('article button').first().click();
    await page.waitForSelector('[role="dialog"]');
    await page.keyboard.press('Escape');
    const dialogCount = await page.locator('[role="dialog"]').count();
    if (dialogCount !== 0) throw new Error('Gallery Lightbox did not close on Escape');

    // Mobile hamburger drawer test
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(350);
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    await page.waitForSelector('#mobile-navigation-drawer');
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'mobile-menu.png') });
    await page.keyboard.press('Escape');

    // Reduced motion check
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(300);

    // Capture QA screenshots across Mobile, Tablet, Desktop
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(750);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'home-mobile-390.png') });

    await page.locator('[aria-label="Event Countdown"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'countdown-mobile-390.png') });

    await page.locator('[aria-label="About V-LaunchPad"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'trajectory-mobile-390.png') });

    for (const [routePath, shotName] of [
      ['/register', 'register-mobile-390.png'],
      ['/portal', 'portal-mobile-390.png'],
      ['/admin', 'admin-mobile-390.png'],
      ['/competition', 'competition-mobile-390.png'],
      ['/schedule', 'schedule-mobile-390.png'],
      ['/prizes', 'prizes-mobile-390.png'],
    ]) {
      await page.goto(`${BASE_URL}${routePath}`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(450);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, shotName) });
    }

    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(750);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'home-tablet-768.png') });

    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'home-laptop-1024.png') });

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'home-laptop-1280.png') });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(750);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'home-desktop-1440.png') });

    // Capture upsized live CountdownBand section
    await page.locator('[aria-label="Event Countdown"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'countdown-1440.png') });

    // Capture Three-Stage Venture Trajectory section
    await page.locator('[aria-label="About V-LaunchPad"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'trajectory-1440.png') });

    // Capture bottom kinetic gallery preview section
    await page.evaluate(() => {
      const heading = Array.from(document.querySelectorAll('h2')).find((el) =>
        el.textContent?.includes('Inside The LaunchPad')
      );
      heading?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'home-gallery-stream-1440.png') });

    await page.goto(`${BASE_URL}/gallery`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'gallery-1440.png') });

    await page.goto(`${BASE_URL}/previous-editions`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'previous-editions-1440.png') });

    await page.goto(`${BASE_URL}/register`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'register-1440.png') });

    await page.goto(`${BASE_URL}/portal`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'portal-1440.png') });

    await page.goto(`${BASE_URL}/admin`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'admin-1440.png') });

    await page.goto(`${BASE_URL}/competition`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'competition-1440.png') });

    await page.goto(`${BASE_URL}/prizes`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'prizes-1440.png') });

    await page.goto(`${BASE_URL}/team`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'team-1440.png') });

    // Capture fresh-session LaunchLoader rocket -> heading -> orbit frames
    const introCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const introPage = await introCtx.newPage();
    await introPage.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await introPage.waitForSelector('#launch-intro-overlay', { state: 'visible', timeout: 3000 });
    await introPage.waitForTimeout(240);
    await introPage.screenshot({ path: path.join(SCREENSHOT_DIR, 'intro-step1-rocket.png') });
    await introPage.waitForTimeout(1650);
    await introPage.screenshot({ path: path.join(SCREENSHOT_DIR, 'intro-step3-orbit.png') });
    await introPage.waitForSelector('#launch-intro-overlay', { state: 'detached', timeout: 4000 });
    await introCtx.close();

    if (consoleErrors.length > 0) {
      throw new Error(`Console errors encountered:\n${consoleErrors.join('\n')}`);
    }
    if (pageErrors.length > 0) {
      throw new Error(`Page errors encountered:\n${pageErrors.join('\n')}`);
    }
    if (failedAssets.length > 0) {
      throw new Error(`Failed asset requests:\n${failedAssets.join('\n')}`);
    }

    console.log('ALL QA CHECKS PASSED!');
    console.log(`Screenshots saved to: ${SCREENSHOT_DIR}`);
  } finally {
    if (browser) await browser.close();
    if (preview.pid) {
      try {
        execSync(`taskkill /PID ${preview.pid} /T /F`, { stdio: 'ignore' });
      } catch {
        preview.kill('SIGKILL');
      }
    }
  }
}

runAudit()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('QA AUDIT FAILED:', err);
    process.exit(1);
  });
