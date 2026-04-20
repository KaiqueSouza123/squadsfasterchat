const puppeteer = require('puppeteer');
const http = require('http');
const fs = require('fs');
const path = require('path');

const BASE_DIR = __dirname;
const PORT = 9886;

function slide01() {
  return `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900;700;500;400&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1440px; overflow: hidden; background: #2b8c4f; font-family: 'Montserrat', sans-serif; position: relative; }


  /* thin accent lines */
  .line-top { position: absolute; top: 200px; left: 80px; right: 80px; height: 1px; background: rgba(255,255,255,0.18); z-index: 1; }
  .line-bot { position: absolute; bottom: 200px; left: 80px; right: 80px; height: 1px; background: rgba(255,255,255,0.18); z-index: 1; }

  .logo { position: absolute; top: 52px; left: 70px; height: 80px; width: auto; z-index: 2; }

  .quote-wrap { position: absolute; top: 50%; left: 80px; right: 80px; transform: translateY(-50%); z-index: 2; text-align: center; }
  .quote-mark { display: none; }
  .quote-text { color: white; font-size: 106px; font-weight: 900; line-height: 1.0; letter-spacing: -2px; text-transform: uppercase; }
  .quote-text .em { color: #a8f0c6; }

  .author { position: absolute; bottom: 140px; left: 0; right: 0; text-align: center; color: rgba(255,255,255,0.5); font-size: 30px; font-weight: 500; letter-spacing: 1px; z-index: 2; }
</style>
</head>
<body>
  <div class="line-top"></div>
  <div class="line-bot"></div>
  <div class="quote-wrap">
    <div class="quote-text">
      E SE VOCÊ<br>RESPONDESSE<br>TODOS OS CLIENTES<br><span class="em">NA HORA?</span>
    </div>
  </div>
  <div class="author">@FasterChat</div>
</body></html>`;
}

const files = { 'slide-01.html': slide01() };

for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(BASE_DIR, name), content, 'utf8');
  console.log(`Written: ${name}`);
}

const server = http.createServer((req, res) => {
  const filePath = path.join(BASE_DIR, req.url.split('?')[0]);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) { res.writeHead(404); res.end(); return; }
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'text/html';
  res.writeHead(200, { 'Content-Type': mime });
  fs.createReadStream(filePath).pipe(res);
});

(async () => {
  await new Promise(resolve => server.listen(PORT, resolve));
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1440, deviceScaleFactor: 1 });

  for (const name of Object.keys(files)) {
    const url = `http://localhost:${PORT}/${name}`;
    const outPath = path.join(BASE_DIR, name.replace('.html', '.png'));
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 20000 });
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: outPath });
    console.log(`Rendered: ${name}`);
  }

  await browser.close();
  server.close();
  console.log('\nDone!');
})();
