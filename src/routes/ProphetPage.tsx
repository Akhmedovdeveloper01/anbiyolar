import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { entryById, index, loadProphet } from '../data/load';
import type { ProphetFile } from '../data/types';
import { useTitle, usePrefs } from '../state/prefs';
import { Section } from '../components/Section';
import { Claims, HiddenNote, useVisible } from '../components/Claims';
import { AyahCard } from '../components/AyahCard';
import { HadithCard } from '../components/HadithCard';
import { NameWithHonorific } from '../components/Honorific';
import { REGION_NAMES } from '../data/regionNames';
import { useMediaQuery } from '../state/useMediaQuery';

const TOC = [
  ['ism', 'Ismi va laqablari'], ['nasab', 'Nasabi, joyi va qavmi'], ['davr', 'Davri'], ['davat', "Da'vati"],
  ['mojiza', "Mo'jizalari"], ['voqealar', 'Asosiy voqealar'], ['kitob', 'Kitob va sahifalar'], ['oyatlar', 'Oyatlar'],
  ['hadislar', 'Sahih hadislar'], ['ibrat', 'Ibratlar'], ['ixtilof', 'Ixtilofli masalalar va zaif rivoyatlar'], ['manbalar', 'Manbalar'],
] as const;

function ProphetLinks({ ids }: { ids?: string[] }) {
  if (!ids?.length) return <>—</>;
  return (
    <>
      {ids.map((id, i) => {
        const e = entryById(id);
        if (!e) return null;
        return (
          <span key={id}>
            {i > 0 && ', '}
            {e.status !== 'empty' ? <Link to={`/p/${id}`}>{e.name.uz}</Link> : e.name.uz}
          </span>
        );
      })}
    </>
  );
}

export function ProphetPage() {
  const { id = '' } = useParams();
  const entry = entryById(id);
  const [data, setData] = useState<ProphetFile | null | undefined>(undefined);
  const { strict } = usePrefs();
  const narrow = useMediaQuery('(max-width: 860px)');

  useEffect(() => {
    let live = true;
    setData(undefined);
    loadProphet(id).then((d) => live && setData(d));
    return () => { live = false; };
  }, [id]);

  const title = entry ? `${entry.name.uz} ${entry.honorific} — Anbiyolar`.replace('  ', ' ') : 'Anbiyolar';
  useTitle(id === 'muhammad' ? 'Muhammad ﷺ — Anbiyolar' : title);

  const hadiths = useVisible(data?.sections.hadiths ?? []);

  if (!entry) return <div className="wrap narrow"><h1>Topilmadi</h1><p><Link to="/">Bosh sahifa</Link></p></div>;
  if (data === undefined) return <div className="wrap narrow"><p aria-live="polite">Yuklanmoqda…</p></div>;
  if (data === null) {
    return (
      <div className="wrap narrow">
        <h1><NameWithHonorific name={entry.name.uz} honorific={entry.honorific} id={entry.id} /></h1>
        <p>Bu sahifa hali tayyorlanmoqda.</p>
      </div>
    );
  }

  const s = data.sections;
  const order = index.entries.filter((e) => e.category === 'prophet');
  const pos = order.findIndex((e) => e.id === id);
  const prev = order[pos - 1], next = order[pos + 1];

  return (
    <div className="wrap prophet">
      <nav className="breadcrumb" aria-label="Yo'l"><Link to="/">Silsila</Link> / {entry.order}-payg'ambar</nav>

      <header className="prophet-head">
        <p className="prophet-ar" lang="ar" dir="rtl">{data.name.ar}{data.id !== 'muhammad' && <span className="ar-hon"> عليه السلام</span>}</p>
        <h1><NameWithHonorific name={data.name.uz} honorific={data.honorific} id={data.id} /></h1>
        <dl className="facts">
          <div><dt>Qur'onda zikri</dt><dd>
            {s.identity.quran_mentions.count ?? '—'} marta
            {!s.identity.quran_mentions.verified && <span className="unverified">tekshirilmagan</span>}
            <details className="inline-details"><summary>qanday sanalgan</summary><p>{s.identity.quran_mentions.method}</p></details>
          </dd></div>
          {entry.ulul_azm && <div><dt>Toifa</dt><dd>Ulul-azm <span title="Ixtilofli masala">⚪</span></dd></div>}
          <div><dt>Holati</dt><dd>{data.status === 'approved' ? 'Tasdiqlangan' : 'Qoralama — tekshiruvda'}</dd></div>
        </dl>
        {strict && <p className="strict-banner">«Faqat Qur'on va sahih hadis» rejimi yoqilgan — 🟡🟠🔴⚪ belgili ma'lumotlar yashirilgan.</p>}
      </header>

      <div className="prophet-layout">
        <nav className="toc" aria-label="Mundarija">
          {/* Telefonda mundarija yig'iq turadi, kompyuterda doim ochiq */}
          <details open={!narrow} key={narrow ? 'm' : 'd'}>
            <summary>Mundarija</summary>
            <ol>{TOC.map(([a, t]) => <li key={a}><a href={`#${a}`} onClick={(e) => { e.preventDefault(); document.getElementById(a)?.scrollIntoView({ behavior: 'smooth' }); document.getElementById(a)?.focus({ preventScroll: true }); }}>{t}</a></li>)}</ol>
          </details>
        </nav>

        <article className="prophet-body">
          <Section id="ism" n={1} title="Ismi va laqablari"><Claims claims={s.identity.titles} /></Section>

          <Section id="nasab" n={2} title="Nasabi, yashagan joyi va qavmi">
            <h3>Nasabi</h3><Claims claims={s.lineage.nasab} />
            <h3>Yashagan joyi</h3><Claims claims={s.lineage.place} />
            {!!s.lineage.region_ids?.length && (
              <ul className="chip-list" aria-label="Xaritadagi hududlar">
                {s.lineage.region_ids.map((r) => <li key={r}><Link to={`/xarita?r=${r}`} className="chip">⌖ Xaritada: {REGION_NAMES[r] ?? r}</Link></li>)}
              </ul>
            )}
            <h3>Qavmi</h3><Claims claims={s.lineage.people} />
          </Section>

          <Section id="davr" n={3} title="Davri">
            <dl className="era">
              <div><dt>Undan oldin</dt><dd><ProphetLinks ids={s.era.after} /></dd></div>
              <div><dt>Undan keyin</dt><dd><ProphetLinks ids={s.era.before} /></dd></div>
              {!!s.era.contemporaries?.length && <div><dt>Zamondoshlari</dt><dd><ProphetLinks ids={s.era.contemporaries} /></dd></div>}
            </dl>
            <Claims claims={s.era.relative} />
          </Section>

          <Section id="davat" n={4} title="Da'vati va qavmining javobi">
            <h3>Asosiy xabari</h3><Claims claims={s.dawah.message} />
            <h3>Qavmining javobi</h3><Claims claims={s.dawah.response} />
          </Section>

          <Section id="mojiza" n={5} title="Mo'jizalari"><Claims claims={s.miracles} /></Section>

          <Section id="voqealar" n={6} title="Hayotidagi asosiy voqealar">
            <ol className="events">
              {s.events.map((ev, i) => <li key={i}><h3>{ev.title}</h3><Claims claims={ev.claims} /></li>)}
            </ol>
          </Section>

          <Section id="kitob" n={7} title="Nozil bo'lgan kitob yoki sahifalar">
            {s.scripture.books.length > 0 && <p>{s.scripture.books.map((b) => index.books[b].uz).join(', ')}</p>}
            <Claims claims={s.scripture.claims} />
          </Section>

          <Section id="oyatlar" n={8} title="U haqda kelgan oyatlar">
            <p className="section-intro">Arabcha matn Tanzil loyihasining Usmoniy matnidan avtomatik olingan. O'zbekcha ma'no tarjimasi — loyihaning ishchi tarjimasi, mutaxassis tekshiruvini kutmoqda.</p>
            <div className="ayat">{s.ayat.map((a, i) => <AyahCard key={i} ayah={a} />)}</div>
          </Section>

          <Section id="hadislar" n={9} title="U haqda kelgan sahih hadislar">
            <p className="section-intro">Hadis matnlari ma'no tarjimasi. Hadis raqamlari tekshirilmaguncha ko'rsatilmaydi — taxminiy raqamlar «nomzod» deb belgilangan.</p>
            {hadiths.visible.map((h, i) => <HadithCard key={i} hadith={h} />)}
            <HiddenNote count={hadiths.hidden} />
          </Section>

          <Section id="ibrat" n={10} title="Qissasidan olinadigan ibratlar"><Claims claims={s.lessons} /></Section>

          <Section id="ixtilof" n={11} title="Ixtilofli masalalar va zaif rivoyatlar" tone="warn">
            <p className="section-intro">Bu blokdagi ma'lumotlar aqida yoki amal uchun dalil emas — faqat izoh va tanishtirish uchun keltirilgan.</p>
            <Claims claims={s.disputed} />
          </Section>

          <Section id="manbalar" n={12} title="Manbalar ro'yxati">
            <ul className="biblio">
              {s.bibliography.map((b) => (
                <li key={b.key}><strong>{b.title}</strong>{b.author && <> — {b.author}</>}{b.edition && <span className="small"> ({b.edition})</span>}</li>
              ))}
            </ul>
          </Section>
        </article>
      </div>

      <nav className="prev-next" aria-label="Qo'shni payg'ambarlar">
        {prev ? <Link to={`/p/${prev.id}`} className={prev.status === 'empty' ? 'disabled' : ''}>← {prev.name.uz}</Link> : <span />}
        {next ? <Link to={`/p/${next.id}`} className={next.status === 'empty' ? 'disabled' : ''}>{next.name.uz} →</Link> : <span />}
      </nav>
    </div>
  );
}
