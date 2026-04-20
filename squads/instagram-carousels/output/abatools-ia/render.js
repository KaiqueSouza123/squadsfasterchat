const puppeteer = require('puppeteer');
const http = require('http');
const fs = require('fs');
const path = require('path');

const BASE_DIR = __dirname;
const PORT = 9876;

// Built-in HTTP server
const server = http.createServer((req, res) => {
  const filePath = path.join(BASE_DIR, req.url.split('?')[0]);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404); res.end('Not found'); return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.html' ? 'text/html' : ext === '.png' ? 'image/png' : 'text/plain';
  res.writeHead(200, { 'Content-Type': mime });
  fs.createReadStream(filePath).pipe(res);
});

const slides = [
  'carousel-1/slide-01.html',
  'carousel-1/slide-02.html',
  'carousel-1/slide-03.html',
  'carousel-1/slide-04.html',
  'carousel-1/slide-05.html',
  'carousel-1/slide-06.html',
  'carousel-2/slide-01.html',
  'carousel-2/slide-02.html',
  'carousel-2/slide-03.html',
  'carousel-2/slide-04.html',
  'carousel-2/slide-05.html',
  'carousel-2/slide-06.html',
  'carousel-2/slide-07.html',
  'carousel-3/slide-01.html',
  'carousel-3/slide-02.html',
  'carousel-3/slide-03.html',
  'carousel-3/slide-04.html',
  'carousel-3/slide-05.html',
];

(async () => {
  await new Promise(resolve => server.listen(PORT, resolve));
  console.log(`Server running on port ${PORT}`);

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=none']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1440, deviceScaleFactor: 1 });

  for (const slide of slides) {
    const url = `http://localhost:${PORT}/${slide}`;
    const outPath = path.join(BASE_DIR, slide.replace('.html', '.png'));
    console.log(`Rendering: ${slide}`);
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 20000 });
    // Wait for fonts to load
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path: outPath, type: 'png' });
    console.log(`  -> Saved: ${outPath}`);
  }

  await browser.close();
  server.close();
  console.log('\nAll slides rendered successfully!');
})();
