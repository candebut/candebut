// Genera los marcos de película de la portada: node scripts/marcos.mjs
// Cada marco es una imagen con una ventana transparente; el video va detrás.
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const OUT = 'public/film/';
const W = 900;

/** tipo: s8 (Super 8) · s16 (16 mm) · s35 (tira de 35 mm) · papel (copia) · gastado (afiche) */
const marcos = [
  { name: 'visceral', tipo: 's16', ratio: 1.414, src: 'public/img/visceral.webp', seed: 3 },
  { name: 'chofer', tipo: 's8', ratio: 1.62, src: 'public/clips/chofer.jpg', seed: 5 },
  { name: 'los-rotos', tipo: 'gastado', ratio: 1.778, seed: 8 },
  { name: 'el-mundo-nuevo', tipo: 's35', ratio: 1.778, seed: 2, code: '22   ▷ 22A' },
  { name: 'infinito', tipo: 's8', ratio: 1.36, src: 'public/clips/infinito.jpg', seed: 11, gris: true },
  { name: 'cuerpo', tipo: 's16', ratio: 1.4, src: 'public/clips/cuerpo.jpg', seed: 14 },
  { name: 'mirada', tipo: 's35', ratio: 1.36, seed: 17, code: '9   ▷ 9A' },
  { name: 'rodaje-infinito', tipo: 'papel', ratio: 1.5, seed: 21 },
  { name: 'rodaje-chofer', tipo: 'papel', ratio: 1.5, seed: 26 },
];

const svg = (w, h, body) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`);
const rough = (seed, scale) =>
  `<filter id="r" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation=".8"/></filter>`;
const random = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

async function marco(m) {
  const b = {
    s8: { l: 40, r: 18, t: 44, b: 44, rx: 34, rough: 11 },
    s16: { l: 74, r: 20, t: 34, b: 34, rx: 26, rough: 9 },
    s35: { l: 16, r: 16, t: 92, b: 92, rx: 12, rough: 5 },
    papel: { l: 40, r: 40, t: 40, b: 40, rx: 4, rough: 4 },
    gastado: { l: 12, r: 12, t: 12, b: 12, rx: 10, rough: 18 },
  }[m.tipo];
  const ww = W - b.l - b.r;
  const wh = Math.round(ww / m.ratio);
  const H = wh + b.t + b.b;
  const rnd = random(m.seed * 991);
  const layers = [];
  let under = '';
  let over = '';

  if (m.tipo === 's8' || m.tipo === 's16') {
    // Franja del fotograma vecino, arriba y abajo
    let pic = sharp(m.src).resize(ww, wh).modulate({ saturation: 1.1 }).linear(0.85, 16);
    if (m.gris) pic = pic.greyscale();
    const buf = await pic.png().toBuffer();
    const s = b.t - 22;
    for (const [from, to] of [[wh - s, 6], [0, H - s - 6]])
      layers.push({
        input: await sharp(buf).extract({ left: 0, top: from, width: ww, height: s }).png().toBuffer(),
        left: b.l,
        top: to,
      });
    const nh = Math.round(H * (m.tipo === 's8' ? 0.17 : 0.1));
    const ys = m.tipo === 's8' ? [0.5] : [0.12, 0.88];
    over += ys
      .map((y) => `<rect x="${m.tipo === 's8' ? b.l - 30 : 14}" y="${H * y - nh / 2}" width="${m.tipo === 's8' ? 52 : 40}" height="${nh}" rx="9" fill="${m.tipo === 's8' ? '#000' : '#17100a'}" stroke="#6b4a2c" stroke-opacity="${m.tipo === 's8' ? 0 : 0.8}" stroke-width="2"/>`)
      .join('');
  }
  if (m.tipo === 's35') {
    under = `<rect width="100%" height="100%" fill="#2b1a10"/>`;
    for (let x = 22; x < W - 20; x += 72)
      for (const y of [32, H - 32 - 44])
        under += `<rect x="${x}" y="${y}" width="40" height="44" rx="9" fill="#000"/>`;
    const t = (x, y, s) => `<text x="${x}" y="${y}" font-family="Helvetica" font-weight="700" font-size="21" letter-spacing="3" fill="#e8892b" opacity=".85">${s}</text>`;
    under += t(120, 23, m.code) + t(590, 23, 'CB 5219') + t(330, H - 7, m.code);
  }
  if (m.tipo === 'papel') {
    under = `<defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9e0cb"/><stop offset=".6" stop-color="#dccfb3"/><stop offset="1" stop-color="#c9b690"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#p)"/>`;
    for (let i = 0; i < 60; i++)
      under += `<circle cx="${rnd() * W}" cy="${rnd() * H}" r="${0.6 + rnd() * 2}" fill="#7a5c34" opacity="${0.15 + rnd() * 0.35}"/>`;
  }

  // Desgaste dentro de la ventana: viñeta, velado de color y rayas
  const inner = `<defs><radialGradient id="v" r=".78"><stop offset=".5" stop-color="#150a02" stop-opacity="0"/><stop offset="1" stop-color="#150a02" stop-opacity=".5"/></radialGradient>
<linearGradient id="g"><stop offset="0" stop-color="#ff6a14" stop-opacity=".7"/><stop offset=".05" stop-color="#ff9338" stop-opacity=".3"/><stop offset=".2" stop-color="#ffb060" stop-opacity="0"/><stop offset=".96" stop-color="#4256ff" stop-opacity="0"/><stop offset="1" stop-color="#4256ff" stop-opacity=".35"/></linearGradient></defs>
<rect width="100%" height="100%" fill="url(#v)"/>${m.gris || m.tipo === 'gastado' || m.tipo === 's35' ? '' : '<rect width="100%" height="100%" fill="url(#g)"/>'}${
    m.tipo === 'gastado' || m.tipo === 'papel'
      ? Array.from({ length: 26 }, () => {
          const x = rnd() * W, y = rnd() * H;
          return `<path d="M${x} ${y}q${rnd() * 40 - 20} ${rnd() * 30} ${rnd() * 110 - 55} ${rnd() * 70 - 35}" fill="none" stroke="#fff" stroke-width="${0.6 + rnd() * 1.4}" opacity="${0.12 + rnd() * 0.35}"/>`;
        }).join('')
      : ''
  }${m.tipo === 'gastado' ? `<path d="M${W * 0.335} 0l4 ${H * 0.4}-5 ${H * 0.6}M0 ${H * 0.52}l${W * 0.5} 4 ${W * 0.5}-5" stroke="#fff" stroke-width="2.4" opacity=".42" fill="none"/><path d="M${W * 0.338} 0l4 ${H * 0.4}-5 ${H * 0.6}M0 ${H * 0.527}l${W * 0.5} 4 ${W * 0.5}-5" stroke="#000" stroke-width="2" opacity=".28" fill="none"/>` : ''}`;

  const win = svg(W, H, `<defs>${rough(m.seed, b.rough)}</defs><rect x="${b.l}" y="${b.t}" width="${ww}" height="${wh}" rx="${b.rx}" fill="#fff" filter="url(#r)"/>`);
  const base = await sharp({ create: { width: W, height: H, channels: 4, background: '#000' } })
    .composite([...(under ? [{ input: svg(W, H, under) }] : []), ...layers])
    .png()
    .toBuffer();
  const cut = await sharp(base).composite([{ input: win, blend: 'dest-out' }]).png().toBuffer();
  const wear = await sharp(svg(W, H, inner)).composite([{ input: win, blend: 'dest-in' }]).png().toBuffer();
  // Bordes exteriores irregulares
  const edge = svg(W, H, `<defs>${rough(m.seed + 40, m.tipo === 'papel' ? 5 : 9)}</defs><rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="3" fill="#fff" filter="url(#r)"/>`);
  const out = await sharp(cut).composite([{ input: wear }, { input: svg(W, H, over || '<g/>') }]).png().toBuffer();
  const full = await sharp(out).composite([{ input: edge, blend: 'dest-in' }]).png().toBuffer();
  await sharp(full).resize(m.tipo === 'papel' ? 440 : 720).webp({ quality: 78, alphaQuality: 90 }).toFile(`${OUT}${m.name}.webp`);

  const pct = (v, t) => +((v / t) * 100).toFixed(2);
  return [m.name, {
    ratio: +(W / H).toFixed(4),
    inset: [pct(b.t, H), pct(b.r, W), pct(b.b, H), pct(b.l, W)].map((v) => `${v}%`).join(' '),
  }];
}

// Grano y polvo, compartidos por todas las piezas
const N = 180;
const px = Buffer.alloc(N * N * 4);
const r = random(77);
for (let i = 0; i < N * N; i++) {
  const v = r() + r() + r() - 1.5;
  px.fill(v > 0 ? 255 : 0, i * 4, i * 4 + 3);
  px[i * 4 + 3] = Math.min(255, Math.abs(v) * 120);
}
await sharp(px, { raw: { width: N, height: N, channels: 4 } }).webp({ quality: 60, alphaQuality: 60 }).toFile(`${OUT}grano.webp`);
let d = '';
for (let i = 0; i < 46; i++) d += `<ellipse cx="${r() * 900}" cy="${r() * 900}" rx="${1 + r() * 3}" ry="${1 + r() * 2}" fill="${r() > 0.35 ? '#fff' : '#000'}" opacity="${0.4 + r() * 0.5}"/>`;
for (let i = 0; i < 9; i++) d += `<path d="M${r() * 900} ${r() * 900}q${r() * 50 - 25} ${r() * 50} ${r() * 70 - 35} ${r() * 60}" stroke="#fff" stroke-width="1.6" fill="none" opacity=".6"/>`;
for (let i = 0; i < 4; i++) d += `<rect x="${r() * 900}" width="1.6" height="900" fill="#fff" opacity="${0.16 + r() * 0.2}"/>`;
await sharp(svg(900, 900, d)).webp({ quality: 70 }).toFile(`${OUT}polvo.webp`);

writeFileSync('src/data/marcos.json', JSON.stringify(Object.fromEntries(await Promise.all(marcos.map(marco))), null, 2) + '\n');
