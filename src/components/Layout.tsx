import { Link, NavLink, Outlet } from 'react-router-dom';
import { usePrefs } from '../state/prefs';

export function Layout() {
  const { theme, setTheme, strict, setStrict } = usePrefs();
  return (
    <>
      <a className="skip-link" href="#main">Asosiy mazmunga o'tish</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link to="/" className="logo" aria-label="Anbiyolar — bosh sahifa">
            <span className="logo-ar" lang="ar" dir="rtl">الأنبياء</span>
            <span className="logo-text">
              <span className="logo-uz">Anbiyolar</span>
              <span className="logo-tagline">Payg'ambarlar silsilasi — Qur'on va sahih sunnat asosida</span>
            </span>
          </Link>
          <div className="controls">
            <button
              type="button"
              className={`toggle ${strict ? 'on' : ''}`}
              aria-pressed={strict}
              onClick={() => setStrict(!strict)}
              title="Yoqilganda 🟡🟠🔴⚪ belgili ma'lumotlar yashiriladi"
            >
              <span aria-hidden="true">🟢</span> Faqat Qur'on va sahih
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'Kunduzgi rejimga o\'tish' : 'Tungi rejimga o\'tish'}
            >
              <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
            </button>
          </div>
        </div>
        <nav className="wrap main-nav" aria-label="Asosiy bo'limlar">
          <NavLink to="/" end>Silsila</NavLink>
          <NavLink to="/kirish">Kirish</NavLink>
          <NavLink to="/xarita">Xarita</NavLink>
          <NavLink to="/shajara">Shajara</NavLink>
          <NavLink to="/ixtilofli">Ixtilofli shaxslar</NavLink>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p>Ma'lumotlar ishonchli manbalar asosida tayyorlangan. Diniy masalalarda olimlarga murojaat qiling.</p>
          <p className="small">
            Qur'on matni: <a href="https://tanzil.net" rel="noopener">Tanzil Project</a> (Usmoniy, CC BY 3.0).
          </p>
        </div>
      </footer>
    </>
  );
}
