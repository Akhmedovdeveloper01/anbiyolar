import { Claims } from '../components/Claims';
import { Section } from '../components/Section';
import { loadIntro } from '../data/load';
import { useAsync } from '../state/useAsync';
import { useTitle } from '../state/prefs';
import { GRADES } from '../data/grades';

export function IntroPage() {
  useTitle('Kirish — Anbiyolar');
  const intro = useAsync(loadIntro, []);
  return (
    <div className="wrap reading">
      <header className="page-head">
        <h1>Kirish</h1>
        <p className="lead">Payg'ambarlar haqida umumiy tushunchalar: nabiy va rasul farqi, ulul-azm payg'ambarlar va ularning soni haqidagi rivoyatlar.</p>
      </header>
      {intro === undefined && <p aria-live="polite">Yuklanmoqda…</p>}
      {intro?.sections.map((s, i) => (
        <Section key={s.id} id={s.id} n={i + 1} title={s.title}><Claims claims={s.claims} /></Section>
      ))}
      <Section id="belgilar" n={(intro?.sections.length ?? 0) + 1} title="Ishonchlilik belgilari">
        <p className="section-intro">Saytdagi har bir ma'lumot yonida uning darajasini ko'rsatuvchi belgi turadi. «Faqat Qur'on va sahih» rejimida faqat 🟢 belgili ma'lumotlar ko'rsatiladi.</p>
        <ul className="legend-list">
          {Object.entries(GRADES).map(([k, g]) => (
            <li key={k}><span aria-hidden="true">{g.icon}</span> <strong>{g.label}</strong> — {g.desc}</li>
          ))}
        </ul>
        <p className="section-intro">«tekshirilmagan» yorlig'i — raqam yoki matn hali asl manbada qayta tekshirilmaganini bildiradi. <mark className="ph">[Manba tekshirilishi kerak]</mark> — ma'lumotning manbasi hali topilmagan.</p>
      </Section>
    </div>
  );
}
