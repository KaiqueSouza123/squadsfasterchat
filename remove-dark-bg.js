const { Jimp } = require('jimp');

const SRC = 'C:/Users/kaiqu/Downloads/ICONS/385cd24e-cc01-42a3-be76-769381b5967f.png';
const OUT = 'C:/Users/kaiqu/Downloads/ICONS/phone-hand-dark-nobg.png';

async function removeDarkBg() {
  const img = await Jimp.read(SRC);
  const w = img.bitmap.width;
  const h = img.bitmap.height;
  const data = img.bitmap.data;

  const getIdx = (x, y) => (y * w + x) * 4;
  const isBackground = (x, y) => {
    const i = getIdx(x, y);
    const r = data[i], g = data[i+1], b = data[i+2];
    const brightness = (r + g + b) / 3;
    const variance = Math.max(r,g,b) - Math.min(r,g,b);
    // Background = dark OR (medium brightness AND near-gray/low saturation)
    return brightness < 200 && variance < 40;
  };

  const visited = new Uint8Array(w * h);
  const queue = [];

  // Seed from all 4 edges
  for (let x = 0; x < w; x++) {
    [[x,0],[x,h-1]].forEach(([px,py]) => {
      if (!visited[py*w+px] && isBackground(px,py)) { visited[py*w+px]=1; queue.push([px,py]); }
    });
  }
  for (let y = 0; y < h; y++) {
    [[0,y],[w-1,y]].forEach(([px,py]) => {
      if (!visited[py*w+px] && isBackground(px,py)) { visited[py*w+px]=1; queue.push([px,py]); }
    });
  }

  let qi = 0;
  while (qi < queue.length) {
    const [cx, cy] = queue[qi++];
    const i = getIdx(cx, cy);
    const r = data[i], g = data[i+1], b = data[i+2];
    const brightness = (r + g + b) / 3;
    // Fade out: very dark → fully transparent, medium dark → semi
    data[i+3] = brightness < 80 ? 0 : Math.round(255 * ((brightness - 80) / 120));

    for (const [nx, ny] of [[cx-1,cy],[cx+1,cy],[cx,cy-1],[cx,cy+1]]) {
      if (nx<0||ny<0||nx>=w||ny>=h||visited[ny*w+nx]) continue;
      if (isBackground(nx, ny)) { visited[ny*w+nx]=1; queue.push([nx,ny]); }
    }
  }

  await img.write(OUT);
  console.log('Saved:', OUT);
}

removeDarkBg();
