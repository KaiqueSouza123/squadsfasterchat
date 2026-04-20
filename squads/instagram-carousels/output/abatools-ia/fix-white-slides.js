const puppeteer = require('puppeteer');
const http = require('http');
const fs = require('fs');
const path = require('path');

const BASE_DIR = __dirname;
const PORT = 9879;

function whiteSlide({ handle = '@aba.tools', headline, subtext, dots, fontSize = 112, ctaBtn = false, noNavLeft = false, noNavRight = false }) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900;500&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1440px; overflow: hidden; background: white; font-family: 'Montserrat', 'Arial Black', sans-serif; position: relative; }
  .circle { position: absolute; right: -220px; top: 50%; transform: translateY(-50%); width: 660px; height: 660px; border-radius: 50%; background: #E8503A; z-index: 0; }
  .handle { position: absolute; top: 52px; left: 60px; color: #E8503A; font-size: 34px; font-weight: 500; z-index: 2; }
  .headline { position: absolute; top: 50%; left: 60px; transform: translateY(-56%); color: #E8503A; font-size: ${fontSize}px; font-weight: 900; line-height: 0.9; text-transform: uppercase; letter-spacing: -2px; z-index: 2; max-width: 680px; }
  .subtext { position: absolute; bottom: 230px; left: 60px; color: #555; font-size: 34px; font-weight: 500; line-height: 1.45; max-width: 500px; z-index: 2; }
  .cta-btn { position: absolute; bottom: 185px; left: 60px; background: white; border: 3px solid #E8503A; border-radius: 60px; padding: 20px 48px; display: flex; align-items: center; gap: 18px; box-shadow: 0 4px 20px rgba(232,80,58,0.15); z-index: 2; }
  .cta-text { color: #E8503A; font-size: 36px; font-weight: 900; text-transform: uppercase; letter-spacing: 2px; }
  .cta-sub { position: absolute; bottom: 140px; left: 60px; color: #888; font-size: 28px; font-weight: 500; z-index: 2; }
  .nav-left { position: absolute; left: 28px; top: 50%; transform: translateY(-50%); width: 56px; height: 56px; border-radius: 50%; background: rgba(232,80,58,0.15); display: flex; align-items: center; justify-content: center; color: #E8503A; font-size: 26px; font-weight: 700; z-index: 3; ${noNavLeft ? 'display: none;' : ''} }
  .nav-right { position: absolute; right: 28px; top: 50%; transform: translateY(-50%); width: 56px; height: 56px; border-radius: 50%; background: rgba(232,80,58,0.15); display: flex; align-items: center; justify-content: center; color: #E8503A; font-size: 26px; font-weight: 700; z-index: 3; ${noNavRight ? 'display: none;' : ''} }
  .dots { position: absolute; bottom: 60px; left: 0; right: 0; display: flex; justify-content: center; gap: 14px; z-index: 2; }
  .dot { width: 14px; height: 14px; border-radius: 50%; background: rgba(232,80,58,0.25); }
  .dot.active { background: #E8503A; }
</style>
</head>
<body>
  <div class="circle"></div>
  <div class="handle">${handle}</div>
  <div class="headline">${headline}</div>
  ${subtext ? `<div class="subtext">${subtext}</div>` : ''}
  ${ctaBtn ? `<div class="cta-btn"><span class="cta-text">LINK IN BIO</span><span style="font-size:34px">🔗</span></div><div class="cta-sub">Start using the app today</div>` : ''}
  <div class="nav-left">‹</div>
  <div class="nav-right">›</div>
  <div class="dots">${dots}</div>
</body>
</html>`;
}

function numberWhiteSlide({ number, label, headline, subtext, dots, fontSize = 100 }) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900;500&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1080px; height: 1440px; overflow: hidden; background: white; font-family: 'Montserrat', 'Arial Black', sans-serif; position: relative; }
  .circle { position: absolute; right: -220px; top: 50%; transform: translateY(-50%); width: 660px; height: 660px; border-radius: 50%; background: #E8503A; z-index: 0; }
  .handle { position: absolute; top: 52px; left: 60px; color: #E8503A; font-size: 34px; font-weight: 500; z-index: 2; }
  .number { position: absolute; top: 28%; left: 60px; transform: translateY(-100%); color: #E8503A; font-size: 170px; font-weight: 900; line-height: 1; opacity: 0.1; z-index: 2; }
  .label { position: absolute; top: 28%; left: 60px; color: #E8503A; font-size: 44px; font-weight: 900; text-transform: uppercase; letter-spacing: 6px; z-index: 2; }
  .headline { position: absolute; top: 36%; left: 60px; color: #E8503A; font-size: ${fontSize}px; font-weight: 900; line-height: 0.9; text-transform: uppercase; letter-spacing: -2px; z-index: 2; max-width: 680px; }
  .subtext { position: absolute; bottom: 240px; left: 60px; color: #555; font-size: 34px; font-weight: 500; line-height: 1.45; max-width: 500px; z-index: 2; }
  .nav-left { position: absolute; left: 28px; top: 50%; transform: translateY(-50%); width: 56px; height: 56px; border-radius: 50%; background: rgba(232,80,58,0.15); display: flex; align-items: center; justify-content: center; color: #E8503A; font-size: 26px; font-weight: 700; z-index: 3; }
  .nav-right { position: absolute; right: 28px; top: 50%; transform: translateY(-50%); width: 56px; height: 56px; border-radius: 50%; background: rgba(232,80,58,0.15); display: flex; align-items: center; justify-content: center; color: #E8503A; font-size: 26px; font-weight: 700; z-index: 3; }
  .dots { position: absolute; bottom: 60px; left: 0; right: 0; display: flex; justify-content: center; gap: 14px; z-index: 2; }
  .dot { width: 14px; height: 14px; border-radius: 50%; background: rgba(232,80,58,0.25); }
  .dot.active { background: #E8503A; }
</style>
</head>
<body>
  <div class="circle"></div>
  <div class="handle">@aba.tools</div>
  <div class="number">${number}</div>
  <div class="label">${label}</div>
  <div class="headline">${headline}</div>
  <div class="subtext">${subtext}</div>
  <div class="nav-left">‹</div>
  <div class="nav-right">›</div>
  <div class="dots">${dots}</div>
</body>
</html>`;
}

function dot(active, total) {
  return Array.from({length: total}, (_, i) => `<div class="dot${i === active ? ' active' : ''}"></div>`).join('');
}

const files = {
  'carousel-1/slide-02.html': whiteSlide({
    headline: 'HORAS PERDIDAS BUSCANDO MATERIAIS',
    subtext: 'Quantas horas por semana você gasta organizando kits, atualizações e protocolos?',
    fontSize: 108, dots: dot(1, 6)
  }),
  'carousel-1/slide-04.html': whiteSlide({
    headline: 'E SE A IA FIZESSE ISSO POR VOCÊ?',
    subtext: 'Organização, sugestões e materiais — tudo no lugar certo, na hora certa.',
    fontSize: 112, dots: dot(3, 6)
  }),
  'carousel-1/slide-06.html': whiteSlide({
    headline: 'SEU ABA HUB COMPLETO',
    subtext: 'Materials, updates, community and support — all in one place.',
    fontSize: 120, ctaBtn: true, noNavRight: true, dots: dot(5, 6)
  }),
  'carousel-2/slide-02.html': numberWhiteSlide({
    number: '1', label: '#1',
    headline: 'ORGANIZA TODOS OS SEUS KITS',
    subtext: 'Sem mais pastas bagunçadas ou arquivos perdidos no drive.',
    fontSize: 100, dots: dot(1, 7)
  }),
  'carousel-2/slide-04.html': numberWhiteSlide({
    number: '3', label: '#3',
    headline: 'MANTÉM TUDO ATUALIZADO',
    subtext: 'Você recebe as novidades diretamente no app — sem buscar em grupos.',
    fontSize: 100, dots: dot(3, 7)
  }),
  'carousel-2/slide-06.html': numberWhiteSlide({
    number: '5', label: '#5',
    headline: 'APRENDE COM CADA SESSÃO',
    subtext: 'Quanto mais você usa, mais inteligente ela fica para o seu paciente.',
    fontSize: 100, dots: dot(5, 7)
  }),
  'carousel-3/slide-01.html': whiteSlide({
    headline: 'LEARN AND CONNECT',
    subtext: 'A IA que aproxima quem cuida de quem ama.',
    fontSize: 140, noNavLeft: true, dots: dot(0, 5)
  }),
  'carousel-3/slide-03.html': whiteSlide({
    headline: 'EVERYTHING ORGANIZED',
    subtext: 'A IA entrega os materiais certos, no momento certo — para terapeuta e família.',
    fontSize: 112, dots: dot(2, 5)
  }),
  'carousel-3/slide-05.html': whiteSlide({
    headline: 'YOUR ABA HUB IS HERE',
    subtext: 'Materials, updates, community and support — all in one place.',
    fontSize: 118, ctaBtn: true, noNavRight: true, dots: dot(4, 5)
  }),
};

for (const [rel, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(BASE_DIR, rel), content, 'utf8');
  console.log(`Written: ${rel}`);
}

const server = http.createServer((req, res) => {
  const filePath = path.join(BASE_DIR, req.url.split('?')[0]);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': 'text/html' });
  fs.createReadStream(filePath).pipe(res);
});

(async () => {
  await new Promise(resolve => server.listen(PORT, resolve));
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1440, deviceScaleFactor: 1 });

  for (const rel of Object.keys(files)) {
    const url = `http://localhost:${PORT}/${rel}`;
    const outPath = path.join(BASE_DIR, rel.replace('.html', '.png'));
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 20000 });
    await new Promise(r => setTimeout(r, 900));
    await page.screenshot({ path: outPath });
    console.log(`Rendered: ${rel}`);
  }

  await browser.close();
  server.close();
  console.log('\nDone!');
})();
