import { Link, useSearchParams } from 'react-router-dom';
import basemap from '../data/basemap.json';
import { ClaimItem } from '../components/Claims';
import { GradeBadge } from '../components/GradeBadge';
import { STRICT_GRADES } from '../data/grades';
import { entryById, entryPath, loadRegions } from '../data/load';
import type { Region } from '../data/types';
import { usePrefs, useTitle } from '../state/prefs';
import { useAsync } from '../state/useAsync';

// scripts/build-basemap.mjs dagi proyeksiya bilan bir xil (teng oraliqli, lat0 kengligida masshtablangan)
const K = Math.cos((basemap.lat0 * Math.PI) / 180);
const project = (lat: number, lon: number) => [
  (lon - basemap.bbox.lonMin) * K * basemap.scale,
  (basemap.bbox.latMax - lat) * basemap.scale,
] as const;
const kmToPx = (km: number) => (km / 111.2) * basemap.scale;

// Telefonda yorlig'i faqat tanlanganda ko'rinadigan zich hududlar
const DENSE = new Set(['quds', 'olik-dengiz', 'sinay', 'madyan']);

const SEAS = [
  { name: "O'rta yer dengizi", lat: 33.6, lon: 30.2 },
  { name: 'Qizil dengiz', lat: 20.5, lon: 38.6, rotate: 57 },
  { name: "Fors ko'rfazi", lat: 27.3, lon: 51.0, rotate: -35 },
  { name: 'Arab dengizi', lat: 14.2, lon: 55.2 },
];

// Zich joylashgan hududlar uchun yorliq yo'nalishi: [dx, dy, anchor]
const LABEL: Record<string, [number, number, 'start' | 'end']> = {
  quds: [-14, -8, 'end'], 'olik-dengiz': [12, 22, 'start'], sinay: [-14, 22, 'end'], madyan: [14, 6, 'start'],
  shom: [20, -30, 'start'], misr: [0, 0, 'start'], judi: [-12, -4, 'end'],
};

export function MapPage() {
  useTitle('Xarita — Anbiyolar');
  const { strict } = usePrefs();
  const [params, setParams] = useSearchParams();
  const data = useAsync(loadRegions, []);
  const selectedId = params.get('r');
  const select = (id: string | null) => setParams(id ? { r: id } : {}, { replace: true });

  const all = data?.regions ?? [];
  const regions = strict ? all.filter((r) => STRICT_GRADES.has(r.basis.grade)) : all;
  const hidden = all.length - regions.length;
  const selected = regions.find((r) => r.id === selectedId) ?? null;

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Xarita</h1>
        <p className="lead">Payg'ambarlar yashagan va da'vat qilgan hududlar. Aniq bo'lmagan joylar <span className="dash-sample" aria-hidden="true" /> uzuq chiziq bilan — taxminiy hudud sifatida ko'rsatilgan. Rang — joylashuvning ishonchlilik darajasi.</p>
        {hidden > 0 && <p className="hidden-note">«Faqat Qur'on va sahih» rejimida {hidden} ta hudud yashirildi.</p>}
      </header>

      <div className="map-layout">
        <figure className="map-figure">
          <svg viewBox={`0 0 ${basemap.width} ${basemap.height}`} role="group" aria-label="Yaqin Sharq xaritasi: payg'ambarlar hududlari">
            <rect width={basemap.width} height={basemap.height} className="map-sea" />
            <path d={basemap.land} className="map-land" />
            {SEAS.map((s) => {
              const [x, y] = project(s.lat, s.lon);
              return <text key={s.name} x={x} y={y} className="map-sea-label" transform={s.rotate ? `rotate(${s.rotate} ${x} ${y})` : undefined} aria-hidden="true">{s.name}</text>;
            })}
            {regions.map((r) => {
              const [x, y] = project(r.geometry.center[0], r.geometry.center[1]);
              const rad = Math.max(kmToPx(r.geometry.radius_km), 9);
              const isSel = r.id === selectedId;
              return (
                <g
                  key={r.id}
                  className={`map-region rg-${r.basis.grade} ${r.approximate ? 'approx' : ''} ${isSel ? 'sel' : ''} ${DENSE.has(r.id) ? 'dense' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSel}
                  aria-label={`${r.name.uz}${r.approximate ? ', taxminiy hudud' : ''}`}
                  onClick={() => select(isSel ? null : r.id)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(isSel ? null : r.id); } }}
                >
                  <circle cx={x} cy={y} r={rad} />
                  <circle cx={x} cy={y} r={3.5} className="dot" />
                  {/* Barmoq bilan bosish uchun kattaroq ko'rinmas maydon */}
                  <circle cx={x} cy={y} r={Math.max(rad, 34)} className="hit" />
                  {(() => {
                    const [dx, dy, anchor] = LABEL[r.id] ?? [Math.min(rad, 30) * 0.7 + 6, -6, 'start'];
                    return <text x={x + dx} y={y + dy} textAnchor={anchor} className="map-label">{r.name.uz}</text>;
                  })()}
                </g>
              );
            })}
          </svg>
          <figcaption className="small"><span className="mobile-only">Hududni bosing yoki pastdagi ro'yxatdan tanlang. </span>Xarita asosi: Natural Earth (public domain). Hududlar chegaralari shartli.</figcaption>
        </figure>

        <aside className="map-panel" aria-live="polite">
          {selected ? <RegionDetails region={selected} onClose={() => select(null)} /> : (
            <p className="section-intro">Batafsil ma'lumot uchun xaritadagi hududni tanlang.</p>
          )}
        </aside>
      </div>

      <section aria-labelledby="rl-h" className="region-list">
        <h2 id="rl-h">Hududlar ro'yxati</h2>
        <ul>
          {regions.map((r) => (
            <li key={r.id}>
              <button type="button" className={`region-btn ${r.id === selectedId ? 'on' : ''}`} onClick={() => select(r.id)} aria-pressed={r.id === selectedId}>
                <GradeBadge grade={r.basis.grade} /> {r.name.uz}{r.approximate && <span className="tag">taxminan</span>}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function RegionDetails({ region, onClose }: { region: Region; onClose: () => void }) {
  return (
    <div>
      <div className="panel-head">
        <h2>{region.name.uz} <span className="panel-ar" lang="ar" dir="rtl">{region.name.ar}</span></h2>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Yopish">×</button>
      </div>
      {region.approximate && <p><span className="tag">taxminiy hudud</span></p>}
      <ul className="claims"><ClaimItem claim={region.basis} /></ul>
      {!!region.prophets?.length && (
        <>
          <h3>Bu hudud bilan bog'liq</h3>
          <ul className="chip-list">
            {region.prophets.map((id) => {
              const e = entryById(id);
              return e ? <li key={id}><Link to={entryPath(id)} className="chip">{e.name.uz}</Link></li> : null;
            })}
          </ul>
        </>
      )}
    </div>
  );
}
