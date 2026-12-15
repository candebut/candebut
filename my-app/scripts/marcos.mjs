// Genera los marcos de película de la portada: node scripts/marcos.mjs
// Cada marco es una imagen con una ventana transparente; el video va detrás.
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const OUT = 'public/film/';
const W = 900;

/** tipo: s8 (Super 8) · s16 (16 mm) · papel (copia) · gastado (afiche) */
const marcos = [
  { name: 'visceral', tipo: 'gastado', ratio: 1.414, doblez: [0.66, 0.34], seed: 3 },
  { name: 'chofer', tipo: 'gastado', ratio: 1.7, doblez: [0.5, 0.72], seed: 5 },
  { name: 'los-rotos', tipo: 'gastado', ratio: 1.778, doblez: [0.335, 0.52], seed: 8 },
  { name: 'el-mundo-nuevo', tipo: 's16', ratio: 1.778, src: 'public/img/el-mundo-nuevo.webp', seed: 2, velo: true },
  { name: 'infinito', tipo: 's8', ratio: 1.36, src: 'public/clips/infinito.jpg', seed: 11, gris: true },
  { name: 'cuerpo', tipo: 's16', ratio: 1.4, src: 'public/clips/cuerpo.jpg', seed: 14 },
  { name: 'mirada', tipo: 's8', ratio: 1.36, src: 'public/clips/mirada.jpg', seed: 17 },
  { name: 'infinito-puerta', tipo: 's8', ratio: 1.6, src: 'public/clips/infinito-puerta.jpg', seed: 21 },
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
  if (m.tipo === 'papel') {
    under = `<defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9e0cb"/><stop offset=".6" stop-color="#dccfb3"/><stop offset="1" stop-color="#c9b690"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#p)"/>`;
    for (let i = 0; i < 60; i++)
      under += `<circle cx="${rnd() * W}" cy="${rnd() * H}" r="${0.6 + rnd() * 2}" fill="#7a5c34" opacity="${0.15 + rnd() * 0.35}"/>`;
  }

  // Pliegues: cada afiche está doblado en otro lugar ([x, y] en proporción)
  const linea = (dx, dy, color, ancho, op) => {
    const [x, y] = m.doblez;
    return `<path d="M${W * x + dx} 0l4 ${H * 0.4}-5 ${H * 0.6}M0 ${H * y + dy}l${W * 0.5} 4 ${W * 0.5}-5" stroke="${color}" stroke-width="${ancho}" opacity="${op}" fill="none"/>`;
  };
  const pliegues = m.doblez ? linea(0, 0, '#fff', 2.4, 0.42) + linea(3, 4, '#000', 2, 0.28) : '';

  // Desgaste dentro de la ventana: viñeta, velado de color y rayas
  const inner = `<defs><radialGradient id="v" r=".78"><stop offset=".5" stop-color="#150a02" stop-opacity="0"/><stop offset="1" stop-color="#150a02" stop-opacity=".5"/></radialGradient>
<linearGradient id="g"><stop offset="0" stop-color="#ff6a14" stop-opacity=".7"/><stop offset=".05" stop-color="#ff9338" stop-opacity=".3"/><stop offset=".2" stop-color="#ffb060" stop-opacity="0"/><stop offset=".96" stop-color="#4256ff" stop-opacity="0"/><stop offset="1" stop-color="#4256ff" stop-opacity=".35"/></linearGradient></defs>
${m.velo ? '<rect width="100%" height="100%" fill="#4a3626" opacity=".2"/>' : ''}<rect width="100%" height="100%" fill="url(#v)"/>${m.gris || m.tipo === 'gastado' ? '' : '<rect width="100%" height="100%" fill="url(#g)"/>'}${
    m.tipo === 'gastado' || m.tipo === 'papel'
      ? Array.from({ length: 26 }, () => {
          const x = rnd() * W, y = rnd() * H;
          return `<path d="M${x} ${y}q${rnd() * 40 - 20} ${rnd() * 30} ${rnd() * 110 - 55} ${rnd() * 70 - 35}" fill="none" stroke="#fff" stroke-width="${0.6 + rnd() * 1.4}" opacity="${0.12 + rnd() * 0.35}"/>`;
        }).join('')
      : ''
  }${pliegues}`;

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
  await sharp(full).resize(m.name === 'rodaje-chofer' ? 440 : 720).webp({ quality: 78, alphaQuality: 90 }).toFile(`${OUT}${m.name}.webp`);

  const pct = (v, t) => +((v / t) * 100).toFixed(2);
  return [m.name, {
    // Cambia con la imagen, para que el navegador no muestre una versión guardada
    v: createHash('md5').update(readFileSync(`${OUT}${m.name}.webp`)).digest('hex').slice(0, 8),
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
