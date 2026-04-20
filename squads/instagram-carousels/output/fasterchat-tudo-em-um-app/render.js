const puppeteer = require('puppeteer');
const http = require('http');
const fs = require('fs');
const path = require('path');

const BASE_DIR = __dirname;
const PORT = 9884;

function dot(active, total) {
  return Array.from({length: total}, (_, i) =>
    `<div class="dot${i === active ? ' active' : ''}"></div>`
  ).join('');
}

const logoTag = (blend = false) =>
  `<img class="logo${blend ? ' blend' : ''}" src="logo.png" alt="FasterChat" />`;

// ─── Connector measurements (must match across slides) ───────────────────────
// A: big circle slide-01 right ↔ slide-02 left  — 260px, top 38%
// B: outline circle slide-02 right ↔ slide-03 left — 140px, top 22%
// C: filled dot slide-02 right ↔ slide-03 left   — 72px, bottom 28%

function invertedSlide({ headline, subtext, dots, noNavLeft = false, noNavRight = false }) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900;700;500&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1440px; overflow: hidden; background: white; font-family: 'Montserrat', sans-serif; position: relative; }

  /* bg deco */
  .deco-tl { position: absolute; left: -100px; top: -100px; width: 340px; height: 340px; border-radius: 50%; background: rgba(0,0,0,0.05); z-index: 0; }
  .deco-br { display: none; }
  .conn-br-out { position: absolute; bottom: -140px; right: -140px; width: 280px; height: 280px; border-radius: 50%; background: #2b8c4f; opacity: 0.18; z-index: 0; }

  /* ── CONNECTOR A out (right edge → slide-02 left) ── */
  .conn-a-out { position: absolute; right: -130px; top: 38%; transform: translateY(-50%); width: 260px; height: 260px; border-radius: 50%; background: #2b8c4f; opacity: 0.18; z-index: 1; }
  /* small accent dot also bleeding right, lower */
  .conn-dot-out { position: absolute; right: -20px; bottom: 30%; width: 40px; height: 40px; border-radius: 50%; background: #2b8c4f; opacity: 0.30; z-index: 1; }

  .logo { position: absolute; top: 40px; left: 60px; height: 72px; width: auto; z-index: 2; }
  .headline { position: absolute; top: 38%; left: 60px; right: 60px; transform: translateY(-50%); color: #2b8c4f; font-size: 104px; font-weight: 900; line-height: 1.0; text-transform: uppercase; letter-spacing: -2px; z-index: 2; text-align: left; }
  .headline .em { display: inline-block; }
  .headline .em2 { color: #1d6137; }
  .subtext { position: absolute; bottom: 200px; left: 60px; right: 420px; color: rgba(43,140,79,0.75); font-size: 36px; font-weight: 500; line-height: 1.55; z-index: 2; }
  .hand-phone { position: absolute; bottom: -40px; right: -260px; width: 520px; z-index: 1; pointer-events: none; }
  .nav-left { position: absolute; left: 28px; top: 50%; transform: translateY(-50%); width: 56px; height: 56px; border-radius: 50%; background: rgba(43,140,79,0.12); display: flex; align-items: center; justify-content: center; color: #2b8c4f; font-size: 26px; font-weight: 700; z-index: 3; ${noNavLeft ? 'visibility: hidden;' : ''} }
  .nav-right { position: absolute; right: 28px; top: 50%; transform: translateY(-50%); width: 56px; height: 56px; border-radius: 50%; background: rgba(43,140,79,0.12); display: flex; align-items: center; justify-content: center; color: #2b8c4f; font-size: 26px; font-weight: 700; z-index: 3; ${noNavRight ? 'visibility: hidden;' : ''} }
  .swipe-hint { position: absolute; top: 28px; right: 52px; color: #2b8c4f; font-size: 113px; font-weight: 900; z-index: 5; line-height: 1; -webkit-text-stroke: 4px #2b8c4f; }
  .dots { position: absolute; bottom: 60px; left: 0; right: 0; display: flex; justify-content: center; gap: 14px; z-index: 2; }
  .dot { width: 14px; height: 14px; border-radius: 50%; background: rgba(43,140,79,0.25); }
  .dot.active { background: #2b8c4f; }
</style>
</head>
<body>
  <div class="deco-tl"></div>
  <div class="deco-br"></div>
  <div class="conn-br-out"></div>
  <div class="conn-a-out"></div>
  <div class="conn-dot-out"></div>

  ${logoTag(false)}
  <div class="swipe-hint">→</div>
  <div class="headline">${headline}</div>
  ${subtext ? `<div class="subtext">${subtext}</div>` : ''}
  <img class="hand-phone" src="phone-hand-new.png" />
</body>
</html>`;
}

function whiteSlide({ headline, items, dots, noNavLeft = false, noNavRight = false }) {
  const itemsHtml = items.map(item => `
    <div class="item">
      <div class="item-body">
        <div class="item-title">${item.title}</div>
        <div class="item-desc">${item.desc}</div>
      </div>
    </div>
  `).join('');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900;700;500&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1440px; overflow: hidden; background: #2b8c4f; font-family: 'Montserrat', sans-serif; position: relative; }

  .accent-bar { display: none; }

  .conn-a-in { position: absolute; left: -130px; top: 38%; transform: translateY(-50%); width: 260px; height: 260px; border-radius: 50%; background: rgba(255,255,255,0.18); z-index: 1; }
  .conn-br-in { position: absolute; bottom: -140px; left: -140px; width: 280px; height: 280px; border-radius: 50%; background: rgba(255,255,255,0.18); z-index: 0; }
  .conn-b-out { position: absolute; right: -70px; top: 22%; transform: translateY(-50%); width: 140px; height: 140px; border-radius: 50%; border: 5px solid rgba(255,255,255,0.35); background: transparent; z-index: 1; }
  .conn-c-out { position: absolute; right: -36px; bottom: 28%; width: 72px; height: 72px; border-radius: 50%; background: rgba(255,255,255,0.22); z-index: 1; }
  .conn-dot-in { position: absolute; left: -20px; bottom: 30%; width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,0.20); z-index: 1; }

  .hand-phone { position: absolute; bottom: -40px; left: -260px; width: 520px; z-index: 1; pointer-events: none; }

  .logo { position: absolute; top: 40px; left: 60px; height: 110px; width: auto; z-index: 2; }
  .headline { position: absolute; top: 160px; left: 320px; right: 70px; color: white; font-size: 78px; font-weight: 900; line-height: 0.92; text-transform: uppercase; letter-spacing: -2px; z-index: 4; text-align: right; }
  .headline .em { color: #a8f0c6; }
  .items { position: absolute; top: 50%; left: 320px; right: 70px; transform: translateY(-30%); display: flex; flex-direction: column; gap: 52px; z-index: 4; text-align: right; }
  .item { display: flex; align-items: center; gap: 32px; width: 100%; }
  .item-body { width: 100%; }
  .item-icon { width: 88px; height: 88px; background: rgba(255,255,255,0.15); border: 2px solid rgba(255,255,255,0.25); border-radius: 20px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .item-icon img { width: 60px; height: 60px; object-fit: contain; filter: grayscale(100%); }
  .item-title { color: white; font-size: 36px; font-weight: 900; text-transform: uppercase; letter-spacing: -1px; line-height: 1; }
  .item-title .em { color: #a8f0c6; }
  .item-desc { color: rgba(255,255,255,0.75); font-size: 28px; font-weight: 500; line-height: 1.4; margin-top: 6px; }

  .nav-left { position: absolute; left: 28px; top: 50%; transform: translateY(-50%); width: 56px; height: 56px; border-radius: 50%; background: rgba(43,140,79,0.12); display: flex; align-items: center; justify-content: center; color: #2b8c4f; font-size: 26px; font-weight: 700; z-index: 3; ${noNavLeft ? 'visibility: hidden;' : ''} }
  .nav-right { position: absolute; right: 28px; top: 50%; transform: translateY(-50%); width: 56px; height: 56px; border-radius: 50%; background: rgba(43,140,79,0.12); display: flex; align-items: center; justify-content: center; color: #2b8c4f; font-size: 26px; font-weight: 700; z-index: 3; ${noNavRight ? 'visibility: hidden;' : ''} }
  .swipe-hint { position: absolute; top: 28px; right: 52px; color: white; font-size: 113px; font-weight: 900; z-index: 5; line-height: 1; -webkit-text-stroke: 4px white; }
  .dots { position: absolute; bottom: 60px; left: 0; right: 0; display: flex; justify-content: center; gap: 14px; z-index: 2; }
  .dot { width: 14px; height: 14px; border-radius: 50%; background: rgba(255,255,255,0.3); }
  .dot.active { background: white; }
</style>
</head>
<body>
  <div class="accent-bar"></div>
  <div class="conn-a-in"></div>
  <div class="conn-br-in"></div>
  <div class="conn-b-out"></div>
  <div class="conn-c-out"></div>
  <div class="conn-dot-in"></div>
  <img class="hand-phone" src="phone-hand-new.png" />

  <div class="swipe-hint">→</div>
  <div class="headline">${headline}</div>
  <div class="items">${itemsHtml}</div>
</body>
</html>`;
}

function greenSlide({ headline, subtext, dots, ctaBtn = false, noNavLeft = false, noNavRight = false }) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900;700;500&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1440px; overflow: hidden; background: white; font-family: 'Montserrat', sans-serif; position: relative; }

  .deco-br { position: absolute; right: -160px; bottom: -160px; width: 580px; height: 580px; border-radius: 50%; background: rgba(43,140,79,0.05); z-index: 0; }
  .deco-tl { display: none; }

  .conn-b-in { position: absolute; left: -70px; top: 22%; transform: translateY(-50%); width: 140px; height: 140px; border-radius: 50%; border: 5px solid #2b8c4f; opacity: 0.22; background: transparent; z-index: 1; }
  .conn-c-in { position: absolute; left: -36px; bottom: 28%; width: 72px; height: 72px; border-radius: 50%; background: #2b8c4f; opacity: 0.20; z-index: 1; }

  .logo { position: absolute; top: 40px; left: 60px; height: 72px; width: auto; z-index: 2; }
  .headline { position: absolute; top: 50%; left: 60px; right: 60px; transform: translateY(-54%); color: #2b8c4f; font-size: 91px; font-weight: 900; line-height: 0.95; text-transform: uppercase; letter-spacing: -2px; z-index: 2; }
  .headline .em { display: inline-block; }
  .headline .em2 { color: #1d6137; }

  .subtext { position: absolute; bottom: 340px; left: 60px; color: rgba(43,140,79,0.75); font-size: 38px; font-weight: 500; line-height: 1.5; max-width: 820px; z-index: 2; }
  .cta-btn { position: absolute; bottom: 175px; left: 60px; background: #2b8c4f; border-radius: 60px; padding: 22px 52px; display: flex; align-items: center; gap: 18px; z-index: 2; }
  .cta-text { color: white; font-size: 36px; font-weight: 900; text-transform: uppercase; letter-spacing: 2px; }
  .cta-sub { position: absolute; bottom: 128px; left: 60px; color: rgba(43,140,79,0.6); font-size: 28px; font-weight: 500; z-index: 2; }
  .nav-left { position: absolute; left: 28px; top: 50%; transform: translateY(-50%); width: 56px; height: 56px; border-radius: 50%; background: rgba(43,140,79,0.12); display: flex; align-items: center; justify-content: center; color: #2b8c4f; font-size: 26px; font-weight: 700; z-index: 3; ${noNavLeft ? 'visibility: hidden;' : ''} }
  .nav-right { position: absolute; right: 28px; top: 50%; transform: translateY(-50%); width: 56px; height: 56px; border-radius: 50%; background: rgba(43,140,79,0.12); display: flex; align-items: center; justify-content: center; color: #2b8c4f; font-size: 26px; font-weight: 700; z-index: 3; ${noNavRight ? 'visibility: hidden;' : ''} }
  .dots { position: absolute; bottom: 60px; left: 0; right: 0; display: flex; justify-content: center; gap: 14px; z-index: 2; }
  .dot { width: 14px; height: 14px; border-radius: 50%; background: rgba(43,140,79,0.25); }
  .dot.active { background: #2b8c4f; }
</style>
</head>
<body>
  <div class="deco-br"></div>
  <div class="deco-tl"></div>
  <div class="conn-b-in"></div>
  <div class="conn-c-in"></div>

  <div class="headline">${headline}</div>
  ${subtext ? `<div class="subtext">${subtext}</div>` : ''}
  ${ctaBtn ? `<div class="cta-btn"><span class="cta-text">LINK IN BIO</span><span style="font-size:34px">🔗</span></div><div class="cta-sub">Comece a usar hoje mesmo</div>` : ''}
</body>
</html>`;
}

const TOTAL = 3;

const files = {
  'slide-01.html': invertedSlide({
    headline: `<span class="em2">TUDO</span> QUE<br>VOCÊ PRECISA<br>EM UM SÓ<br><span class="em2">APP</span>`,
    dots: dot(0, TOTAL),
    noNavLeft: true,
  }),
  'slide-02.html': whiteSlide({
    headline: `O APP QUE<br><span class="em">FAZ TUDO</span>`,
    items: [
      { icon: 'icon-ai.png',      title: '<span class="em">IA</span> que responde 24h', desc: 'Chatbot treinado para o seu negócio — sem dormir, sem errar.' },
      { icon: 'icon-sales.png',   title: 'Catálogo <span class="em">integrado</span>', desc: 'Seus produtos direto no WhatsApp, prontos para vender.' },
      { icon: 'icon-team.png',    title: 'Time <span class="em">em um só lugar</span>', desc: 'Múltiplos atendentes, uma caixa de entrada organizada.' },
      { icon: 'icon-metrics.png', title: 'Métricas <span class="em">em tempo real</span>', desc: 'Veja o que funciona e escale o que converte.' },
    ],
    dots: dot(1, TOTAL),
  }),
  'slide-03.html': greenSlide({
    headline: `SEU<br>WHATSAPP<br><span class="em">PROFISSIONAL</span><br>E <span class="em2">COMPLETO</span>`,
    subtext: 'Um app. Zero bagunça. Resultados de verdade.',
    dots: dot(2, TOTAL),
    ctaBtn: false,
    noNavRight: true,
  }),
};

for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(BASE_DIR, name), content, 'utf8');
  console.log(`Written: ${name}`);
}

const server = http.createServer((req, res) => {
  const filePath = path.join(BASE_DIR, req.url.split('?')[0]);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) { res.writeHead(404); res.end(); return; }
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : ext === '.jpg' ? 'image/jpeg' : 'text/html';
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
