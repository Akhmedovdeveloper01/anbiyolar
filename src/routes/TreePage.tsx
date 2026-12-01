import { Link } from 'react-router-dom';
import { GradeBadge } from '../components/GradeBadge';
import { SourceList } from '../components/SourceRef';
import { Text } from '../components/Text';
import { STRICT_GRADES } from '../data/grades';
import { entryById, loadLineage } from '../data/load';
import type { LineageLink, Relation } from '../data/types';
import { usePrefs, useTitle } from '../state/prefs';
import { useAsync } from '../state/useAsync';

// Tugunlarning joylashuvi (taxminiy avlodlar bo'yicha; vertikal o'q — aniq vaqt emas)
const POS: Record<string, [number, number]> = {
  odam: [560, 40], idris: [430, 120], nuh: [560, 200],
  hud: [300, 290], solih: [430, 290], ibrohim: [640, 290], lut: [860, 290],
  ismoil: [470, 390], shuayb: [640, 400], ishoq: [810, 390],
  yaqub: [810, 480], ayyub: [1000, 480],
  yusuf: [520, 580], horun: [650, 580], muso: [770, 580], dovud: [880, 580], zakariyo: [990, 580], yunus: [1090, 580],
  muhammad: [300, 690], ilyos: [650, 690], sulaymon: [880, 690], yahyo: [990, 690], iso: [1090, 690],
};
const REL: Record<Relation, string> = {
  father_of: 'otasi', brother_of: 'akasi', descendant_of: 'avlodi', nephew_of: 'jiyani', relative_of: 'qarindoshi',
};
// Chiziq yo'nalishi: yuqoridagi (ajdod) tugundan pastdagisiga
const ends = (l: LineageLink) => (l.relation === 'father_of' ? [l.from, l.to] : [l.to, l.from]);

export function TreePage() {
  useTitle('Shajara — Anbiyolar');
  const { strict } = usePrefs();
  const data = useAsync(loadLineage, []);
  const all = data?.links ?? [];
  const links = strict ? all.filter((l) => STRICT_GRADES.has(l.basis.grade)) : all;
  const hidden = all.length - links.length;
  const nodes = Object.keys(POS);

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Shajara</h1>
        <p className="lead">Payg'ambarlar orasidagi nasl aloqalari. Chiziq rangi — aloqaning ishonchlilik darajasi; uzuq chiziq — uzoq avlod (oradagi bo'g'inlar ko'rsatilmagan). Vertikal joylashuv taxminiy va aniq vaqtni bildirmaydi.</p>
        {hidden > 0 && <p className="hidden-note">«Faqat Qur'on va sahih» rejimida {hidden} ta aloqa yashirildi.</p>}
      </header>

      <p className="scroll-hint mobile-only" aria-hidden="true">Shajarani to'liq ko'rish uchun yon tomonga suring →</p>
      <figure className="tree-figure" tabIndex={0} aria-label="Shajara (yon tomonga aylantiriladi)">
        <svg viewBox="200 0 960 740" role="group" aria-label="Payg'ambarlar shajarasi">
          {links.map((l, i) => {
            const [a, b] = ends(l);
            if (!POS[a] || !POS[b]) return null;
            const [x1, y1] = POS[a], [x2, y2] = POS[b];
            const side = l.relation === 'brother_of' || l.relation === 'relative_of' || l.relation === 'nephew_of';
            const d = side ? `M${x1},${y1} L${x2},${y2}` : `M${x1},${y1 + 14} C${x1},${(y1 + y2) / 2} ${x2},${(y1 + y2) / 2} ${x2},${y2 - 14}`;
            return (
              <path key={i} d={d} className={`tree-edge eg-${l.basis.grade} ${l.relation === 'descendant_of' ? 'far' : ''}`}>
                <title>{`${entryById(l.from)?.name.uz} — ${entryById(l.to)?.name.uz}ning ${REL[l.relation]}`}</title>
              </path>
            );
          })}
          {nodes.map((id) => {
            const e = entryById(id); if (!e) return null;
            const [x, y] = POS[id];
            const w = Math.max(64, e.name.uz.length * 9 + 22);
            return (
              <Link key={id} to={`/p/${id}`} className="tree-node" aria-label={e.name.uz}>
                <rect x={x - w / 2} y={y - 15} width={w} height={30} rx={15} />
                <text x={x} y={y + 5} textAnchor="middle">{e.name.uz}</text>
              </Link>
            );
          })}
        </svg>
      </figure>

      <section aria-labelledby="tl-h">
        <h2 id="tl-h">Aloqalar va ularning asosi</h2>
        <ul className="claims">
          {links.map((l, i) => (
            <li key={i} className={`claim claim-${l.basis.grade}`}>
              <div className="claim-head"><GradeBadge grade={l.basis.grade} /></div>
              <p className="claim-text">
                <Link to={`/p/${l.from}`}>{entryById(l.from)?.name.uz}</Link> — <Link to={`/p/${l.to}`}>{entryById(l.to)?.name.uz}</Link>ning {REL[l.relation]}.{' '}
                <span className="claim-note"><Text>{l.basis.text}</Text></span>
              </p>
              <SourceList sources={l.basis.sources} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
