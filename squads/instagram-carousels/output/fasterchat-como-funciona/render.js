const puppeteer = require('puppeteer');
const http = require('http');
const fs = require('fs');
const path = require('path');

const BASE_DIR = __dirname;
const PORT = 9885;

function dot(active, total) {
  return Array.from({length: total}, (_, i) =>
    `<div class="dot${i === active ? ' active' : ''}"></div>`
  ).join('');
}

const TOTAL = 3;

// ─── SLIDE 01 — White bg, pain hook ──────────────────────────────────────────
function slide01() {
  return `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900;700;500&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1440px; overflow: hidden; background: white; font-family: 'Montserrat', sans-serif; position: relative; }

  /* bg deco */
  .deco-tl { position: absolute; left: -100px; top: -100px; width: 340px; height: 340px; border-radius: 50%; background: rgba(0,0,0,0.04); z-index: 0; }

  /* connector: bottom-right → slide-02 bottom-left */
  .conn-br { position: absolute; bottom: -140px; right: -140px; width: 280px; height: 280px; border-radius: 50%; background: #2b8c4f; opacity: 0.18; z-index: 0; }
  /* connector: mid-right → slide-02 mid-left */
  .conn-mr { position: absolute; right: -130px; top: 38%; transform: translateY(-50%); width: 260px; height: 260px; border-radius: 50%; background: #2b8c4f; opacity: 0.14; z-index: 0; }


  .logo { position: absolute; top: 40px; left: 60px; height: 72px; width: auto; z-index: 2; }
  .swipe-hint { position: absolute; top: 28px; right: 160px; color: #2b8c4f; font-size: 113px; font-weight: 900; z-index: 5; line-height: 1; -webkit-text-stroke: 4px #2b8c4f; }

  .headline { position: absolute; top: 50%; left: 60px; right: 60px; transform: translateY(-54%); color: #2b8c4f; font-size: 118px; font-weight: 900; line-height: 0.93; text-transform: uppercase; letter-spacing: -2px; z-index: 2; }
  .headline .em { display: inline-block; }
  .headline .em2 { color: #1d6137; }

  .mascote { position: absolute; right: -240px; top: 22%; transform: translateY(-50%) rotate(-18deg); width: 480px; z-index: 3; }

  .dots { position: absolute; bottom: 60px; left: 0; right: 0; display: flex; justify-content: center; gap: 14px; z-index: 2; }
  .dot { width: 14px; height: 14px; border-radius: 50%; background: rgba(43,140,79,0.25); }
  .dot.active { background: #2b8c4f; }
</style>
</head>
<body>
  <div class="deco-tl"></div>
  <div class="conn-br"></div>
  <div class="conn-mr"></div>
  <img class="mascote" src="mascote.webp" />
  <img class="logo" src="logo.png" />
  <div class="swipe-hint">→</div>
  <div class="headline">
    VOCÊ NÃO<br>
    <span class="em2">RESPONDE</span><br>
    ELE <span class="em">COMPRA</span><br>
    <span class="em2">DE OUTRO</span>
  </div>
</body></html>`;
}

// ─── SLIDE 02 — Green bg, how it works ───────────────────────────────────────
function slide02() {
  const items = [
    { icon: 'icon-ai.png',      title: 'IA <span class="em">responde em segundos</span>', desc: 'Seu cliente manda msg às 2h da manhã. O FasterChat responde na hora.' },
    { icon: 'icon-sales.png',   title: '<span class="em">venda</span> sem atrito',         desc: 'Catálogo integrado. Do interesse ao pedido em menos de 1 minuto.' },
    { icon: 'icon-team.png',    title: 'time <span class="em">sempre pronto</span>',        desc: 'Precisa de humano? Vai pro vendedor certo. Sem espera, sem atrito.' },
    { icon: 'icon-metrics.png', title: 'você <span class="em">vê tudo</span>',              desc: 'Dashboard em tempo real. Zero achismo — só o que converte.' },
  ];

  const itemsHtml = items.map(i => `
    <div class="item">
      <div class="item-body">
        <div class="item-title">${i.title}</div>
        <div class="item-desc">${i.desc}</div>
      </div>
    </div>`).join('');

  return `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900;700;500&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1440px; overflow: hidden; background: #2b8c4f; font-family: 'Montserrat', sans-serif; position: relative; }

  .deco-tl { position: absolute; left: -100px; top: -100px; width: 340px; height: 340px; border-radius: 50%; background: rgba(255,255,255,0.06); z-index: 0; }

  /* connector in: mid-left ← slide-01 mid-right */
  .conn-ml { position: absolute; left: -130px; top: 38%; transform: translateY(-50%); width: 260px; height: 260px; border-radius: 50%; background: rgba(255,255,255,0.14); z-index: 0; }
  /* connector in: bottom-left ← slide-01 bottom-right */
  .conn-bl { position: absolute; bottom: -140px; left: -140px; width: 280px; height: 280px; border-radius: 50%; background: rgba(255,255,255,0.18); z-index: 0; }
  /* connector out → slide-03 */
  .conn-b-out { position: absolute; right: -70px; top: 22%; transform: translateY(-50%); width: 140px; height: 140px; border-radius: 50%; border: 5px solid rgba(255,255,255,0.35); background: transparent; z-index: 1; }
  .conn-c-out { position: absolute; right: -36px; bottom: 28%; width: 72px; height: 72px; border-radius: 50%; background: rgba(255,255,255,0.22); z-index: 1; }

  .logo { position: absolute; top: 40px; left: 60px; height: 110px; width: auto; z-index: 2; }
  .swipe-hint { position: absolute; top: 28px; right: 160px; color: white; font-size: 113px; font-weight: 900; z-index: 5; line-height: 1; -webkit-text-stroke: 4px white; }

  .headline { position: absolute; top: 140px; left: 320px; right: 70px; color: white; font-size: 78px; font-weight: 900; line-height: 0.92; text-transform: uppercase; letter-spacing: -2px; z-index: 4; text-align: right; }
  .headline .em { color: #a8f0c6; }

  .items { position: absolute; top: 50%; left: 260px; right: 70px; transform: translateY(-30%); display: flex; flex-direction: column; gap: 52px; z-index: 4; text-align: left; }
  .item { display: flex; align-items: center; gap: 32px; }
  .item-icon { width: 88px; height: 88px; background: rgba(255,255,255,0.15); border: 2px solid rgba(255,255,255,0.25); border-radius: 20px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .item-icon img { width: 60px; height: 60px; object-fit: contain; filter: grayscale(100%) brightness(0) invert(1); }
  .item-title { color: white; font-size: 34px; font-weight: 900; text-transform: uppercase; letter-spacing: -1px; line-height: 1; }
  .item-title .em { color: #a8f0c6; }
  .item-desc { color: rgba(255,255,255,0.75); font-size: 27px; font-weight: 500; line-height: 1.4; margin-top: 6px; }

  .mascote { position: absolute; left: -240px; top: 22%; transform: translateY(-50%) rotate(-18deg); width: 480px; z-index: 3; }

  .dots { position: absolute; bottom: 60px; left: 0; right: 0; display: flex; justify-content: center; gap: 14px; z-index: 2; }
  .dot { width: 14px; height: 14px; border-radius: 50%; background: rgba(255,255,255,0.3); }
  .dot.active { background: white; }
</style>
</head>
<body>
  <div class="deco-tl"></div>
  <div class="conn-ml"></div>
  <div class="conn-bl"></div>
  <div class="conn-b-out"></div>
  <div class="conn-c-out"></div>
  <img class="mascote" src="mascote.webp" />
  <div class="swipe-hint">→</div>
  <div class="headline">COMO<br><span class="em">FUNCIONA</span></div>
  <div class="items">${itemsHtml}</div>
</body></html>`;
}

// ─── SLIDE 03 — White bg, result CTA ─────────────────────────────────────────
function slide03() {
  return `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900;700;500&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1440px; overflow: hidden; background: white; font-family: 'Montserrat', sans-serif; position: relative; }

  .deco-br { position: absolute; right: -160px; bottom: -160px; width: 520px; height: 520px; border-radius: 50%; background: rgba(0,0,0,0.05); z-index: 0; }

  /* connectors in from slide-02 */
  .conn-b-in { position: absolute; left: -70px; top: 22%; transform: translateY(-50%); width: 140px; height: 140px; border-radius: 50%; border: 5px solid #2b8c4f; opacity: 0.22; background: transparent; z-index: 1; }
  .conn-c-in { position: absolute; left: -36px; bottom: 28%; width: 72px; height: 72px; border-radius: 50%; background: #2b8c4f; opacity: 0.20; z-index: 1; }

  .logo { position: absolute; top: 40px; left: 60px; height: 72px; width: auto; z-index: 2; }

  .headline { position: absolute; top: 50%; left: 60px; right: 60px; transform: translateY(-54%); color: #2b8c4f; font-size: 118px; font-weight: 900; line-height: 0.90; text-transform: uppercase; letter-spacing: -3px; z-index: 2; }
  .headline .em { display: inline-block; }
  .headline .em2 { color: #1d6137; }

  .subtext { position: absolute; bottom: 230px; left: 60px; right: 60px; color: rgba(43,140,79,0.75); font-size: 36px; font-weight: 500; line-height: 1.5; z-index: 2; }

  .dots { position: absolute; bottom: 60px; left: 0; right: 0; display: flex; justify-content: center; gap: 14px; z-index: 2; }
  .dot { width: 14px; height: 14px; border-radius: 50%; background: rgba(43,140,79,0.25); }
  .dot.active { background: #2b8c4f; }
</style>
</head>
<body>
  <div class="deco-br"></div>
  <div class="conn-b-in"></div>
  <div class="conn-c-in"></div>
  <div class="headline">
    NA PRÁTICA:<br>
    <span class="em2">ZERO</span><br>
    CLIENTE<br>
    <span class="em2">ESPERANDO</span>
  </div>
  <div class="subtext">Enquanto você lê isso, o FasterChat já respondeu pelo menos 3 clientes seus.</div>
</body></html>`;
}

// ─── Write & Render ───────────────────────────────────────────────────────────
const files = {
  'slide-01.html': slide01(),
  'slide-02.html': slide02(),
  'slide-03.html': slide03(),
};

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
