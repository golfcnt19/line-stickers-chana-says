/* eslint-disable */
// Head-only close-up of both glasses states — for eyeballing face/glasses tweaks
// without squinting at 370x320 stickers. Writes preview/zoom.html.
const fs = require('fs'), path = require('path');
const ROOT = __dirname;
const src = fs.readFileSync(path.join(ROOT, 'gen.js'), 'utf8')
  .replace(/^const OUT[\s\S]*?fs\.mkdirSync[^\n]*\n/m, '')
  .replace(/items\.forEach[\s\S]*$/m, '')
  .replace(/fs\.writeFileSync/g, '//fs.writeFileSync');
const box = {};
eval(src + '\nbox.person = person;');
const mk = (o) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="280" viewBox="99 2 173 133">` +
  `${box.person(Object.assign({ headOnly: true }, o))}</svg>`;
fs.mkdirSync(path.join(ROOT, 'preview'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'preview/zoom.html'),
  `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#EDEDF0;display:flex;gap:10px;padding:10px}</style>` +
  mk({ mouthKind: 'smile' }) + mk({ glasses: 'up', eyes: 'wide', mouthKind: 'oh' }));
console.log('preview/zoom.html');
