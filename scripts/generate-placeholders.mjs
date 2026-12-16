/**
 * Genereert tijdelijke, procedureel opgebouwde beeldmaterialen (betonstructuren)
 * zolang er nog geen echte projectfoto's van Kismet Betonboringen beschikbaar zijn.
 *
 * Vervangen: plaats een echte foto met exact dezelfde bestandsnaam in
 * src/assets/images/ (liefst JPG, minimaal 2400px breed voor de hero).
 * Astro genereert automatisch AVIF/WebP en responsive formaten.
 *
 * Gebruik: npm run images:placeholders   (overschrijft alleen met --force)
 */
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'src/assets/images';
const FORCE = process.argv.includes('--force');
mkdirSync(OUT, { recursive: true });

// Deterministische random zodat de build reproduceerbaar is
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function concrete(w, h, seed, tone = 0.36) {
  const r = rng(seed);
  // Grind/aggregaat: kleine onregelmatige stipjes
  let aggregate = '';
  const count = Math.round((w * h) / 2600);
  for (let i = 0; i < count; i++) {
    const x = r() * w, y = r() * h, rx = 0.6 + r() * 3.2, ry = rx * (0.5 + r() * 0.6);
    const l = Math.round(40 + r() * 90);
    aggregate += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${Math.round(r() * 180)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="rgb(${l},${l},${l - 3})" opacity="${(0.25 + r() * 0.45).toFixed(2)}"/>`;
  }
  const b = Math.round(255 * tone);
  return `
  <defs>
    <filter id="grain${seed}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="${seed}" result="n"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="table" tableValues="0 0.42"/></feComponentTransfer>
    </filter>
    <filter id="mottle${seed}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.0025 0.004" numOctaves="6" seed="${seed + 7}"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="table" tableValues="0 0.32"/></feComponentTransfer>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="rgb(${b},${b},${b - 4})"/>
  <rect width="${w}" height="${h}" filter="url(#mottle${seed})"/>
  ${aggregate}
  <rect width="${w}" height="${h}" filter="url(#grain${seed})"/>`;
}

function coreHole(cx, cy, rad, id) {
  return `
  <defs>
    <radialGradient id="hole${id}" cx="0.45" cy="0.42" r="0.6">
      <stop offset="0" stop-color="#050505"/><stop offset="0.75" stop-color="#111"/><stop offset="1" stop-color="#2a2a28"/>
    </radialGradient>
    <linearGradient id="rim${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#d9d6cf" stop-opacity="0.85"/><stop offset="0.5" stop-color="#6d6a64" stop-opacity="0.4"/><stop offset="1" stop-color="#1b1b1a" stop-opacity="0.9"/>
    </linearGradient>
  </defs>
  <circle cx="${cx}" cy="${cy}" r="${rad * 1.06}" fill="none" stroke="#000" stroke-opacity="0.35" stroke-width="${rad * 0.08}"/>
  <circle cx="${cx}" cy="${cy}" r="${rad}" fill="url(#hole${id})"/>
  <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="url(#rim${id})" stroke-width="${Math.max(3, rad * 0.035)}"/>
  ${Array.from({ length: 6 }, (_, i) => `<circle cx="${cx}" cy="${cy}" r="${rad * (0.995 - i * 0.004)}" fill="none" stroke="#fff" stroke-opacity="0.05"/>`).join('')}`;
}

function grade(w, h, glow = { x: 0.7, y: 0.3, r: 0.7 }, vignette = 0.75) {
  return `
  <defs>
    <radialGradient id="glow" cx="${glow.x}" cy="${glow.y}" r="${glow.r}">
      <stop offset="0" stop-color="#f6b513" stop-opacity="0.12"/><stop offset="0.45" stop-color="#c98a0b" stop-opacity="0.08"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75">
      <stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${vignette}"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <rect width="${w}" height="${h}" fill="url(#vig)"/>`;
}

function sawCut(x1, y1, x2, y2, width) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0a0a0a" stroke-width="${width}" stroke-linecap="butt"/>
  <line x1="${x1}" y1="${y1 - width / 2}" x2="${x2}" y2="${y2 - width / 2}" stroke="#cfcac0" stroke-opacity="0.35" stroke-width="1.5"/>`;
}

const scenes = {
  // Hero: wand met meerdere kernboringen, gouden lichtval
  'hero-betonboren.jpg': (w = 2560, h = 1440) => `${concrete(w, h, 11, 0.34)}
    ${coreHole(w * 0.68, h * 0.42, 230, 'a')}${coreHole(w * 0.86, h * 0.72, 120, 'b')}${coreHole(w * 0.53, h * 0.78, 80, 'c')}${coreHole(w * 0.9, h * 0.2, 60, 'd')}
    ${grade(w, h, { x: 0.72, y: 0.35, r: 0.6 }, 0.85)}`,
  'dienst-betonboren.jpg': (w = 1800, h = 1350) => `${concrete(w, h, 21, 0.45)}
    ${coreHole(w * 0.38, h * 0.45, 260, 'a')}${coreHole(w * 0.78, h * 0.3, 110, 'b')}${coreHole(w * 0.75, h * 0.72, 150, 'c')}
    ${grade(w, h, { x: 0.35, y: 0.4, r: 0.6 })}`,
  'dienst-betonzagen.jpg': (w = 1800, h = 1350) => `${concrete(w, h, 31, 0.47)}
    <rect x="${w * 0.3}" y="${h * 0.22}" width="${w * 0.42}" height="${h * 0.56}" fill="#070707"/>
    ${sawCut(w * 0.24, h * 0.22, w * 0.78, h * 0.22, 9)}${sawCut(w * 0.24, h * 0.78, w * 0.78, h * 0.78, 9)}
    <line x1="${w * 0.3}" y1="${h * 0.16}" x2="${w * 0.3}" y2="${h * 0.84}" stroke="#0a0a0a" stroke-width="9"/>
    <line x1="${w * 0.72}" y1="${h * 0.16}" x2="${w * 0.72}" y2="${h * 0.84}" stroke="#0a0a0a" stroke-width="9"/>
    <rect x="${w * 0.3}" y="${h * 0.22}" width="${w * 0.42}" height="${h * 0.56}" fill="none" stroke="#bdb8ad" stroke-opacity="0.25" stroke-width="3"/>
    ${grade(w, h, { x: 0.5, y: 0.5, r: 0.55 })}`,
  'dienst-betonfrezen.jpg': (w = 1800, h = 1350) => `${concrete(w, h, 41, 0.44)}
    ${[0.3, 0.42, 0.62].map((p, i) => `<rect x="0" y="${h * p}" width="${w}" height="${34 - i * 8}" fill="#0b0b0b"/><rect x="0" y="${h * p}" width="${w}" height="3" fill="#d4cfc4" opacity="0.3"/>`).join('')}
    <rect x="${w * 0.62}" y="0" width="30" height="${h}" fill="#0b0b0b"/><rect x="${w * 0.62}" y="0" width="3" height="${h}" fill="#d4cfc4" opacity="0.3"/>
    ${grade(w, h, { x: 0.25, y: 0.3, r: 0.65 })}`,
  'dienst-sloopwerk.jpg': (w = 1800, h = 1350) => {
    const r = rng(51);
    const crack = (x, y, ang, len, width, depth) => {
      let d = `M ${x.toFixed(0)} ${y.toFixed(0)}`, out = '';
      for (let i = 0; i < 14; i++) {
        ang += (r() - 0.5) * 0.7; x += Math.cos(ang) * len / 14; y += Math.sin(ang) * len / 14;
        d += ` L ${x.toFixed(0)} ${y.toFixed(0)}`;
        if (depth > 0 && r() < 0.07) out += crack(x, y, ang + (r() - 0.5) * 1.8, len * 0.45, width * 0.55, depth - 1);
      }
      return `<path d="${d}" stroke="#050505" stroke-width="${width.toFixed(1)}" fill="none" stroke-linejoin="round"/><path d="${d}" transform="translate(1.5 -1.5)" stroke="#d8d3c8" stroke-opacity="0.18" stroke-width="1" fill="none"/>` + out;
    };
    let cracks = '';
    for (let i = 0; i < 6; i++) cracks += crack(w * (0.3 + r() * 0.4), h * (0.35 + r() * 0.3), r() * Math.PI * 2, 700 + r() * 500, 5 + r() * 4, 3);
    return `${concrete(w, h, 51, 0.36)}
      <path d="M ${w * 0.55} 0 L ${w} 0 L ${w} ${h * 0.55} L ${w * 0.92} ${h * 0.47} L ${w * 0.86} ${h * 0.5} L ${w * 0.8} ${h * 0.36} L ${w * 0.72} ${h * 0.33} L ${w * 0.7} ${h * 0.2} L ${w * 0.6} ${h * 0.12} Z" fill="#060606"/>
      ${cracks}${grade(w, h, { x: 0.4, y: 0.6, r: 0.6 })}`;
  },
  'over-kismet.jpg': (w = 1600, h = 2000) => `${concrete(w, h, 61, 0.4)}
    ${coreHole(w * 0.5, h * 0.34, 300, 'a')}
    ${sawCut(0, h * 0.7, w, h * 0.7, 10)}${sawCut(0, h * 0.86, w, h * 0.86, 10)}
    ${grade(w, h, { x: 0.5, y: 0.3, r: 0.6 })}`,
  'project-01.jpg': (w = 1600, h = 2000) => `${concrete(w, h, 71, 0.46)}${coreHole(w * 0.5, h * 0.4, 280, 'a')}${coreHole(w * 0.5, h * 0.78, 120, 'b')}${grade(w, h, { x: 0.5, y: 0.35, r: 0.6 })}`,
  'project-02.jpg': (w = 1800, h = 1200) => `${concrete(w, h, 81, 0.5)}<rect x="${w * 0.2}" y="${h * 0.2}" width="${w * 0.24}" height="${h * 0.8}" fill="#080808"/>${sawCut(w * 0.16, h * 0.2, w * 0.48, h * 0.2, 8)}${grade(w, h, { x: 0.3, y: 0.3, r: 0.6 })}`,
  'project-03.jpg': (w = 1800, h = 1200) => `${concrete(w, h, 91, 0.43)}${[0.25, 0.5, 0.75].map((p) => `<rect x="${w * p - 14}" y="0" width="28" height="${h}" fill="#0a0a0a"/><rect x="${w * p - 14}" y="0" width="3" height="${h}" fill="#d0cbc0" opacity="0.3"/>`).join('')}${grade(w, h, { x: 0.7, y: 0.2, r: 0.6 })}`,
  'project-04.jpg': (w = 1600, h = 2000) => `${concrete(w, h, 101, 0.44)}${Array.from({ length: 4 }, (_, i) => coreHole(w * 0.5, h * (0.18 + i * 0.22), 90, 'r' + i)).join('')}${grade(w, h, { x: 0.5, y: 0.2, r: 0.7 })}`,
  'project-05.jpg': (w = 1800, h = 1200) => scenes['dienst-sloopwerk.jpg'](w, h).replace(/concrete/g, 'concrete'),
  'project-06.jpg': (w = 1800, h = 1200) => `${concrete(w, h, 121, 0.48)}${sawCut(0, h * 0.35, w, h * 0.35, 10)}${sawCut(0, h * 0.65, w, h * 0.65, 10)}${sawCut(w * 0.4, 0, w * 0.4, h, 10)}${grade(w, h, { x: 0.2, y: 0.8, r: 0.6 })}`,
  'og-image.jpg': (w = 1200, h = 630) => `${concrete(w, h, 131, 0.3)}${coreHole(w * 0.82, h * 0.5, 170, 'a')}${grade(w, h, { x: 0.8, y: 0.5, r: 0.5 }, 0.9)}
    <rect x="80" y="${h * 0.5 - 150}" width="10" height="300" fill="#F5B301"/>
    <text x="120" y="${h * 0.5 - 70}" font-family="Manrope, Arial, sans-serif" font-size="30" font-weight="800" letter-spacing="8" fill="#F5B301">KISMET BETONBORINGEN</text>
    <text x="120" y="${h * 0.5 + 5}" font-family="Manrope, Arial, sans-serif" font-size="62" font-weight="800" fill="#fff">Precisie in beton.</text>
    <text x="120" y="${h * 0.5 + 80}" font-family="Manrope, Arial, sans-serif" font-size="62" font-weight="800" fill="#fff">Kracht in uitvoering.</text>
    <text x="120" y="${h * 0.5 + 135}" font-family="Manrope, Arial, sans-serif" font-size="24" font-weight="600" fill="#c9c9c9">Betonboren · Betonzagen · Betonfrezen · Sloopwerk — Amsterdam</text>`,
};

for (const [name, fn] of Object.entries(scenes)) {
  const target = name === 'og-image.jpg' ? join('public', name) : join(OUT, name);
  if (existsSync(target) && !FORCE) { console.log('skip  ', target); continue; }
  const body = fn();
  const [, w, h] = fn.toString().match(/w = (\d+), h = (\d+)/);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 84, mozjpeg: true }).toFile(target);
  console.log('write ', target);
}
