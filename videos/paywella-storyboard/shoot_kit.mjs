import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 2280, height: 1200 } });
await p.goto('file://' + process.cwd() + '/uikit.html'); await p.waitForFunction(() => window.__ready);
await (await p.$('#kit')).screenshot({ path: 'sheets/ui_kit.jpg', quality: 88 }); await b.close();
