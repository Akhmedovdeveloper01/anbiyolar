// Xarita asosini (quruqlik konturi) Natural Earth 1:50m ma'lumotidan bir marta yaratadi.
// Natijada src/data/basemap.json — sayt hech qanday tashqi xarita serveriga murojaat qilmaydi.
// Manba: world-atlas (Natural Earth, public domain). Ishga tushirish: node scripts/build-basemap.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const topo = JSON.parse(readFileSync(require.resolve('world-atlas/land-50m.json'), 'utf8'));
const land = feature(topo, topo.objects.land);
const geoms = (land.features ?? [land]).map((f) => f.geometry);
const polygons = geoms.flatMap((g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates));

const BBOX = { lonMin: 27.5, lonMax: 57.5, latMin: 12, latMax: 40.5 };
const LAT0 = 27, K = Math.cos((LAT0 * Math.PI) / 180);
const W = 1000, S = W / ((BBOX.lonMax - BBOX.lonMin) * K), H = Math.round((BBOX.latMax - BBOX.latMin) * S);
const px = ([lon, lat]) => [((lon - BBOX.lonMin) * K * S), ((BBOX.latMax - lat) * S)];

const near = (ring) => ring.some(([lon, lat]) => lon > BBOX.lonMin - 8 && lon < BBOX.lonMax + 8 && lat > BBOX.latMin - 8 && lat < BBOX.latMax + 8);
let d = '';
for (const poly of polygons) for (const ring of poly) {
  if (!near(ring)) continue;
  // Ko'rinadigan maydondan tashqaridagi nuqtalar chegaraga qisiladi (shakl ichkarida o'zgarmaydi), takrorlar tashlanadi.
  const pts = [];
  for (const [lon, lat] of ring) {
    const c = [Math.min(Math.max(lon, BBOX.lonMin - 2), BBOX.lonMax + 2), Math.min(Math.max(lat, BBOX.latMin - 2), BBOX.latMax + 2)];
    const p = px(c).map((v) => v.toFixed(1)).join(',');
    if (pts[pts.length - 1] !== p) pts.push(p);
  }
  if (pts.length > 2) d += 'M' + pts.join('L') + 'Z';
}
writeFileSync(new URL('../src/data/basemap.json', import.meta.url), JSON.stringify({
  source: 'Natural Earth 1:50m (world-atlas@2.0.2), public domain',
  bbox: BBOX, lat0: LAT0, width: W, height: H, scale: S, land: d,
}));
console.log(`basemap: ${W}x${H}, ${(d.length / 1024).toFixed(0)} KB`);
