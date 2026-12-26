// Captures real screenshots and favicons from the deployed apps into public/assets/projects.
//   npm install --no-save --no-package-lock --legacy-peer-deps playwright
//   npx playwright install chromium
//   node scripts/capture-screenshots.mjs
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const OUT = 'public/assets/projects';
const CC = 'https://campusconnect-anushka-2026.onrender.com';
const MC = 'https://metracheck-ai-jj9w.onrender.com';

const SHOTS = [
  { file: 'campusconnect-1.jpg', url: `${CC}/`, title: 'CampusConnect' },
  { file: 'campusconnect-2.jpg', url: `${CC}/mentors.html`, title: 'CampusConnect' },
  { file: 'campusconnect-3.jpg', url: `${CC}/events.html`, title: 'CampusConnect' },
  { file: 'metracheck-1.jpg', url: `${MC}/`, title: 'MetraCheck' },
  { file: 'metracheck-2.jpg', url: `${MC}/`, title: 'MetraCheck', scroll: true },
];
const LOGOS = [
  { file: 'campusconnect-logo.png', url: `${CC}/`, title: 'CampusConnect' },
  { file: 'metracheck-logo.png', url: `${MC}/`, title: 'MetraCheck' },
];

// Free Render services sleep when idle, so wait for the app's own title.
async function open(page, { url, title }) {
  await page.goto(url, { timeout: 180000 });
  await page.waitForFunction((t) => document.title.includes(t), title, { timeout: 180000 });
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(4000);
}

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });

for (const shot of SHOTS) {
  try {
    await open(page, shot);
    if (shot.scroll) {
      const moved = await page.evaluate(() => {
        window.scrollTo(0, window.innerHeight * 0.9);
        return window.scrollY > 200;
      });
      if (!moved) { console.log(`skipped ${shot.file}: page does not scroll`); continue; }
      await page.waitForTimeout(1500);
    }
    await page.screenshot({ path: `${OUT}/${shot.file}`, type: 'jpeg', quality: 88 });
    console.log(`saved ${shot.file}  (${page.url()})`);
  } catch (error) {
    console.log(`FAILED ${shot.file}: ${error.message.split('\n')[0]}`);
  }
}

for (const logo of LOGOS) {
  try {
    await open(page, logo);
    const href = await page.evaluate(
      () => document.querySelector('link[rel~="icon"], link[rel="apple-touch-icon"]')?.href
        ?? `${location.origin}/favicon.ico`,
    );
    let type = 'image/svg+xml';
    let body = decodeURIComponent(href.slice(href.indexOf(',') + 1));
    if (!href.startsWith('data:')) {
      const res = await page.request.get(href);
      type = res.headers()['content-type'] ?? '';
      if (!res.ok() || !type.startsWith('image/')) { console.log(`no favicon for ${logo.title}`); continue; }
      body = await res.body();
    } else {
      type = href.slice(5, href.search(/[;,]/));
      if (href.slice(0, href.indexOf(',')).includes('base64')) body = Buffer.from(body, 'base64');
    }
    const icon = await browser.newPage({ viewport: { width: 128, height: 128 } });
    await icon.setContent(
      `<body style="margin:0"><img width="128" height="128" style="object-fit:contain" src="data:${type};base64,${Buffer.from(body).toString('base64')}">`,
    );
    await icon.screenshot({ path: `${OUT}/${logo.file}`, omitBackground: true });
    await icon.close();
    console.log(`saved ${logo.file}`);
  } catch (error) {
    console.log(`FAILED ${logo.file}: ${error.message.split('\n')[0]}`);
  }
}

await browser.close();
