import { Link, useParams } from 'react-router-dom';
import { AyahCard } from '../components/AyahCard';
import { Claims, HiddenNote, useVisible } from '../components/Claims';
import { GradeBadge } from '../components/GradeBadge';
import { HadithCard } from '../components/HadithCard';
import { Section } from '../components/Section';
import { SourceList } from '../components/SourceRef';
import { Text } from '../components/Text';
import { disputedPersons, entryById, loadDisputed } from '../data/load';
import { useAsync } from '../state/useAsync';
import { useTitle } from '../state/prefs';

export function DisputedList() {
  useTitle("Ixtilofli shaxslar — Anbiyolar");
  return (
    <div className="wrap reading">
      <header className="page-head">
        <h1>Payg'ambarligi ixtilofli shaxslar</h1>
        <p className="lead">Qur'onda yoki sahih hadisda zikr qilingan, ammo payg'ambar bo'lgan-bo'lmagani ulamolar orasida ixtilofli bo'lgan shaxslar. Har birida qarashlar, ularni aytganlar va dalillarning darajasi keltirilgan.</p>
      </header>
      <ul className="card-grid">
        {disputedPersons.map((p) => (
          <li key={p.id}>
            <Link to={`/x/${p.id}`} className="person-card">
              <span className="pc-ar" lang="ar" dir="rtl">{p.name.ar}</span>
              <span className="pc-uz">{p.name.uz}{p.honorific && <span className="honorific"> {p.honorific}</span>}</span>
              <span className="tag">⚪ ixtilofli</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DisputedPage() {
  const { id = '' } = useParams();
  const entry = entryById(id);
  const data = useAsync(() => loadDisputed(id), [id]);
  useTitle(entry ? `${entry.name.uz} — Anbiyolar` : 'Anbiyolar');
  const views = useVisible(data?.views ?? []);
  const hadiths = useVisible(data?.hadiths ?? []);

  if (!entry || data === null) return <div className="wrap narrow"><h1>Topilmadi</h1><p><Link to="/ixtilofli">Ro'yxatga qaytish</Link></p></div>;
  if (data === undefined) return <div className="wrap narrow"><p aria-live="polite">Yuklanmoqda…</p></div>;

  let n = 0;
  return (
    <div className="wrap reading">
      <nav className="breadcrumb" aria-label="Yo'l"><Link to="/ixtilofli">Ixtilofli shaxslar</Link> / {data.name.uz}</nav>
      <header className="prophet-head">
        <p className="prophet-ar" lang="ar" dir="rtl">{data.name.ar}</p>
        <h1>{data.name.uz}{entry.honorific && <span className="honorific"> {entry.honorific}</span>}</h1>
        <p className="question"><GradeBadge grade="ixtilofli" /> {data.question}</p>
      </header>

      <Section id="malumot" n={++n} title="Qur'on va sunnatda u haqda"><Claims claims={data.summary} /></Section>

      <Section id="qarashlar" n={++n} title="Qarashlar va dalillar">
        <ol className="view-cards">
          {views.visible.map((v, i) => (
            <li key={i} className={`claim claim-${v.grade}`}>
              <div className="claim-head"><GradeBadge grade={v.grade} /></div>
              <p className="claim-text"><strong><Text>{v.position}</Text></strong></p>
              <p className="held-by">Aytganlar: <Text>{v.held_by.join(', ')}</Text></p>
              {v.evidence && <p className="claim-note">Dalil: <Text>{v.evidence}</Text></p>}
              <SourceList sources={v.sources} />
            </li>
          ))}
        </ol>
        <HiddenNote count={views.hidden} />
      </Section>

      {!!data.ayat?.length && (
        <Section id="oyatlar" n={++n} title="Oyatlar">
          <div className="ayat">{data.ayat.map((a, i) => <AyahCard key={i} ayah={a} />)}</div>
        </Section>
      )}
      {!!data.hadiths?.length && (
        <Section id="hadislar" n={++n} title="Hadislar">
          {hadiths.visible.map((h, i) => <HadithCard key={i} hadith={h} />)}
          <HiddenNote count={hadiths.hidden} />
        </Section>
      )}
      {!!data.weak_reports?.length && (
        <Section id="zaif" n={++n} title="Zaif rivoyatlar va tarixiy qavllar" tone="warn">
          <p className="section-intro">Bu blokdagi ma'lumotlar dalil emas — faqat tanishtirish uchun.</p>
          <Claims claims={data.weak_reports} />
        </Section>
      )}
      <Section id="manbalar" n={++n} title="Manbalar">
        <ul className="biblio">{data.bibliography.map((b) => <li key={b.key}><strong>{b.title}</strong>{b.author && <> — {b.author}</>}</li>)}</ul>
      </Section>
    </div>
  );
}
