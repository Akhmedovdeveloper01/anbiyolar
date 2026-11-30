import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { disputedPersons, index, prophets } from '../data/load';
import { GRADES } from '../data/grades';
import type { BookCode } from '../data/types';
import { NameWithHonorific } from '../components/Honorific';
import { Text } from '../components/Text';
import { useTitle } from '../state/prefs';
import { REGION_NAMES } from '../data/regionNames';

// Lotin va kirill yozuvidagi apostrof/harf farqlarini tekislab qidirish
const norm = (s: string) => s.toLowerCase().replace(/[ʼ'‘’`ʻ]/g, '').replace(/[ً-ٰٟ]/g, '').replace(/[أإآٱ]/g, 'ا');


export function Home() {
  useTitle("Anbiyolar — Payg'ambarlar silsilasi");
  const [query, setQuery] = useState('');
  const [ululAzm, setUlulAzm] = useState(false);
  const [book, setBook] = useState<BookCode | ''>('');
  const [region, setRegion] = useState('');

  const regionOptions = useMemo(() => [...new Set(prophets.flatMap((p) => p.region_ids ?? []))].sort(), []);
  const filtered = prophets.filter((p) => {
    if (query && !norm(`${p.name.uz} ${p.name.ar}`).includes(norm(query))) return false;
    if (ululAzm && !p.ulul_azm) return false;
    if (book && !p.books?.includes(book)) return false;
    if (region && !p.region_ids?.includes(region)) return false;
    return true;
  });
  const active = query || ululAzm || book || region;

  return (
    <div className="wrap">
      <section className="intro-block">
        <h1>Payg'ambarlar silsilasi</h1>
        <p>
          Qur'oni Karimda nomi zikr qilingan 25 payg'ambar — Odam alayhissalomdan Muhammad ﷺ gacha.
          Tartib nisbiy va taxminiy; aniq yillar berilmaydi. O'rni ixtilofli bo'lganlar{' '}
          <span aria-hidden="true">⚪</span> belgisi bilan ko'rsatilgan.
        </p>
        <details className="legend">
          <summary>Ishonchlilik belgilari</summary>
          <ul>
            {Object.entries(GRADES).map(([k, g]) => (
              <li key={k}><span aria-hidden="true">{g.icon}</span> <strong>{g.label}</strong> — {g.desc}</li>
            ))}
          </ul>
        </details>
      </section>

      <form className="filters" role="search" aria-label="Qidiruv va filtrlar" onSubmit={(e) => e.preventDefault()}>
        <label className="f-search">
          <span className="visually-hidden">Ism bo'yicha qidirish</span>
          <input type="search" placeholder="Ism bo'yicha qidirish (lotin yoki arab)" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label className="f-check">
          <input type="checkbox" checked={ululAzm} onChange={(e) => setUlulAzm(e.target.checked)} /> Ulul-azm
        </label>
        <label className="f-select">
          <span>Kitob</span>
          <select value={book} onChange={(e) => setBook(e.target.value as BookCode | '')}>
            <option value="">Barchasi</option>
            {(Object.keys(index.books) as BookCode[]).map((b) => <option key={b} value={b}>{index.books[b].uz}</option>)}
          </select>
        </label>
        <label className="f-select">
          <span>Hudud</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">Barchasi</option>
            {regionOptions.map((r) => <option key={r} value={r}>{REGION_NAMES[r] ?? r}</option>)}
          </select>
        </label>
        {active && <button type="button" className="link-btn" onClick={() => { setQuery(''); setUlulAzm(false); setBook(''); setRegion(''); }}>Tozalash</button>}
      </form>
      {(ululAzm || book) && (
        <p className="filter-note"><Text>{(ululAzm ? index.filters.ulul_azm : index.filters.books).text}</Text></p>
      )}
      <p className="visually-hidden" aria-live="polite">{filtered.length} ta natija</p>

      <h2 className="visually-hidden">Vaqt chizig'i</h2>
      {filtered.length === 0 && <p className="hidden-note">Hech narsa topilmadi.</p>}
      <ol className={`timeline ${active ? 'is-filtered' : ''}`}>
        {filtered.map((p) => {
          const ready = p.status !== 'empty';
          const body = (
            <>
              <span className="tl-num" aria-hidden="true">{p.order}</span>
              <span className="tl-names">
                <span className="tl-uz"><NameWithHonorific name={p.name.uz} honorific={p.honorific} id={p.id} /></span>
                <span className="tl-ar" lang="ar" dir="rtl">{p.name.ar}</span>
              </span>
              <span className="tl-tags">
                {p.ulul_azm && <span className="tag gold">ulul-azm</span>}
                {p.books?.map((b) => <span key={b} className="tag">{index.books[b].uz}</span>)}
                {p.order_disputed && <span className="tag" title="Tartibdagi o'rni ixtilofli">⚪ o'rni ixtilofli</span>}
                {!ready && <span className="tag muted">tayyorlanmoqda</span>}
              </span>
            </>
          );
          return (
            <li key={p.id} className={`tl-item ${ready ? '' : 'tl-empty'} ${p.order_disputed ? 'tl-disputed' : ''}`}>
              {ready ? <Link to={`/p/${p.id}`} className="tl-card">{body}</Link> : <div className="tl-card">{body}</div>}
              {p.order_note && (
                <details className="tl-note">
                  <summary>Nega ixtilofli?</summary>
                  <p><Text>{p.order_note.text}</Text></p>
                </details>
              )}
            </li>
          );
        })}
      </ol>

      {!active && (
        <section className="home-disputed" aria-labelledby="hd-h">
          <h2 id="hd-h">Payg'ambarligi ixtilofli shaxslar</h2>
          <ul className="card-grid">
            {disputedPersons.map((p) => (
              <li key={p.id}>
                <Link to={`/x/${p.id}`} className="person-card">
                  <span className="pc-ar" lang="ar" dir="rtl">{p.name.ar}</span>
                  <span className="pc-uz">{p.name.uz}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
