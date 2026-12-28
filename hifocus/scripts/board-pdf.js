// Prints boards/storyboard.html to a PDF for review. Usage: npm run board
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const root = path.join(__dirname, '..');
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.join(root, 'boards/storyboard.html'), { waitUntil: 'networkidle' });
  const r = await p.evaluate(async () => { await document.fonts.ready; return {
    fonts: [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`),
    missing: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src),
    overflow: [...document.querySelectorAll('.page')].map((e) => e.scrollHeight - 1080) }; });
  console.log(r);
  await p.pdf({ path: path.join(root, 'storyboard/hi-focus_storyboard_v3.pdf'), width: '1920px', height: '1080px', printBackground: true });
  await b.close();
})();
