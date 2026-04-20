const { Jimp } = require('jimp');
const path = require('path');

const BASE_DIR = __dirname;

async function removeBg(filename) {
  const img = await Jimp.read(path.join(BASE_DIR, filename));
  const w = img.bitmap.width;
  const h = img.bitmap.height;

  // Pass 1: mark white/near-white pixels as transparent
  img.scan(0, 0, w, h, function(x, y, idx) {
    const r = this.bitmap.data[idx];
    const g = this.bitmap.data[idx + 1];
    const b = this.bitmap.data[idx + 2];
    // If very close to white → fully transparent
    if (r > 235 && g > 235 && b > 235) {
      this.bitmap.data[idx + 3] = 0;
    }
    // Soft edge: slightly off-white → semi-transparent white border
    else if (r > 210 && g > 210 && b > 210) {
      const factor = (r - 210) / 25;
      this.bitmap.data[idx + 3] = Math.round(255 * (1 - factor));
    }
  });

  const out = filename.replace('.png', '-nobg.png');
  await img.write(path.join(BASE_DIR, out));
  console.log(`Saved: ${out}`);
}

removeBg('hand-phone-green.png');
