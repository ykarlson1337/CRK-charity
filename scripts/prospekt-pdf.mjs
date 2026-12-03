// Prints /prospekt to public/charity-golf-2027-sponsorprospekt.pdf with headless Chrome,
// so the downloadable prospectus is built from the same data as the site.
//
// Usage: npm run build && npm run prospekt   (then commit the PDF)
// Set CHROME_PATH if Chrome or Chromium is not found automatically.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const OUT = 'public/charity-golf-2027-sponsorprospekt.pdf';
const root = ['.vercel/output/static', 'dist/client', 'dist'].find((d) => existsSync(join(d, 'prospekt')));
if (!root) {
  console.error('prospekt-pdf: no build with /prospekt found. Run `npm run build` first.');
  process.exit(1);
}

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find((p) => p && existsSync(p));
if (!chrome) {
  console.error('prospekt-pdf: Chrome not found. Set CHROME_PATH to the Chrome or Chromium binary.');
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
};

const server = createServer((req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = join(root, path);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});

server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address();
  try {
    // Async on purpose: the server above has to keep answering while Chrome loads the page.
    await promisify(execFile)(chrome, [
      '--headless',
      '--disable-gpu',
      '--no-pdf-header-footer',
      '--virtual-time-budget=15000',
      `--print-to-pdf=${OUT}`,
      `http://127.0.0.1:${port}/prospekt/`,
    ]);
    console.log(`prospekt-pdf: wrote ${OUT}`);
  } catch (err) {
    console.error('prospekt-pdf: Chrome failed.', err.stderr || err.message);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});
