// render.mjs — paint every frame, then encode them into an MP4.
//
// HOW THE EXPORT WORKS, END TO END
//  1. Open index.html in a headless Chromium (a real browser with no window).
//  2. For each frame number i, work out its time  t = i / FPS.
//  3. Call seek(t) in the page. The canvas now holds exactly that frame.
//  4. Read the canvas back as a PNG and write it to out/frames/00000.png ...
//  5. Hand the numbered PNGs to ffmpeg, which joins them into out/kinetic-type.mp4.
//
// Because step 3 depends only on t, the frames can be painted in any order and
// the film comes out identical every time.

import { createRequire } from "node:module";
import http from "node:http";

// Resolved this way rather than with a plain `import` so it works both from a
// local node_modules (after `npm install`) and from a globally installed copy.
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const run = promisify(execFile);

// A tiny static file server. The page loads sketch.js as an ES module, and
// browsers refuse to load modules straight off the filesystem (file:// has no
// origin, so it trips the browser's cross-origin rules). Serving the folder over
// http on a local port is the normal fix.
const TYPES = { ".html":"text/html", ".js":"text/javascript", ".ttf":"font/ttf", ".png":"image/png" };
function serve(dir) {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      const rel = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "") || "index.html";
      const file = path.join(dir, rel);
      if (!file.startsWith(dir)) { res.writeHead(403).end(); return; }
      try {
        const body = await fs.readFile(file);
        res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" });
        res.end(body);
      } catch { res.writeHead(404).end(); }
    });
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
  });
}
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "out");
const FRAMES = path.join(OUT, "frames");

// --sheet renders a contact sheet instead: one frame every half second, tiled.
const wantSheet = process.argv.includes("--sheet");

async function main() {
  await fs.rm(FRAMES, { recursive: true, force: true });
  await fs.mkdir(FRAMES, { recursive: true });

  const { server, port } = await serve(HERE);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on("pageerror", (e) => console.error("PAGE ERROR:", e.message));
  await page.goto(`http://127.0.0.1:${port}/index.html`);
  await page.waitForFunction(() => window.ready === true, null, { timeout: 30000 });

  const fps = await page.evaluate(() => window.FPS);
  const duration = await page.evaluate(() => window.DURATION);
  const total = Math.round(fps * duration);

  console.log(`painting ${total} frames at ${fps}fps (${duration}s)`);

  for (let i = 0; i < total; i++) {
    const t = i / fps;
    // Paint frame t, then read the canvas straight back as PNG bytes.
    const dataUrl = await page.evaluate((time) => {
      window.seek(time);
      return document.querySelector("canvas").toDataURL("image/png");
    }, t);

    const png = Buffer.from(dataUrl.split(",")[1], "base64");
    await fs.writeFile(path.join(FRAMES, String(i).padStart(5, "0") + ".png"), png);

    if (i % 30 === 0) process.stdout.write(`  ${i}/${total}\r`);
  }
  console.log(`  ${total}/${total} painted`);

  await browser.close();
  server.close();

  if (wantSheet) {
    // One tile every 0.5s, 6 across. This is the thing you LOOK at before
    // committing to a full encode.
    const step = Math.round(fps * 0.5);
    const out = path.join(OUT, "contact-sheet.png");
    await run("ffmpeg", ["-y", "-framerate", String(fps),
      "-i", path.join(FRAMES, "%05d.png"),
      "-vf", `select='not(mod(n\\,${step}))',scale=480:-1,tile=6x4`,
      "-frames:v", "1", out]);
    console.log("contact sheet -> " + out);
    return;
  }

  const mp4 = path.join(OUT, "kinetic-type.mp4");
  await run("ffmpeg", ["-y",
    "-framerate", String(fps),
    "-i", path.join(FRAMES, "%05d.png"),
    "-c:v", "libx264",
    "-crf", "16",            // visually lossless for a portfolio master
    "-pix_fmt", "yuv420p",   // the pixel format every player and platform accepts
    "-movflags", "+faststart",
    mp4]);
  console.log("film -> " + mp4);
}

main().catch((e) => { console.error(e); process.exit(1); });
