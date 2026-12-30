import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 2280, height: 1200 }, deviceScaleFactor: 1 });
await p.goto('file://' + process.cwd() + '/boards.html'); await p.waitForFunction(() => window.__ready);
for (const id of ['A', 'B', 'C']) { const el = await p.$('#sheet' + id); await el.screenshot({ path: `sheets/style_${id}.jpg`, quality: 88 }); }
await b.close();
