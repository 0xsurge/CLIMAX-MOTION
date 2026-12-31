import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 2200, height: 1000 }, deviceScaleFactor: 2 });
await p.goto('file://' + process.cwd() + '/screens.html'); await p.waitForFunction(() => window.__ready);
for (const id of ['chats','ask','review','pin','saved']) await (await p.$('#'+id)).screenshot({ path: `ui_${id}.png`, omitBackground: true });
await b.close();
