import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import '@fontsource/amiri/arabic-400.css';
import '@fontsource/amiri/arabic-700.css';
import '@fontsource/scheherazade-new/arabic-400.css';
import './styles/global.css';
import { PrefsProvider } from './state/prefs';
import { Layout } from './components/Layout';
import { Home } from './routes/Home';
import { ProphetPage } from './routes/ProphetPage';
import { DisputedPage, DisputedList } from './routes/DisputedPage';
import { IntroPage } from './routes/IntroPage';
import { NotFound } from './routes/NotFound';
import { ScrollToTop } from './components/ScrollToTop';

// Xarita va shajara og'irroq — faqat ochilganda yuklanadi
const MapPage = lazy(() => import('./routes/MapPage').then((m) => ({ default: m.MapPage })));
const TreePage = lazy(() => import('./routes/TreePage').then((m) => ({ default: m.TreePage })));
const Loading = () => <div className="wrap narrow"><p aria-live="polite">Yuklanmoqda…</p></div>;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PrefsProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="p/:id" element={<ProphetPage />} />
            <Route path="x/:id" element={<DisputedPage />} />
            <Route path="ixtilofli" element={<DisputedList />} />
            <Route path="kirish" element={<IntroPage />} />
            <Route path="xarita" element={<Suspense fallback={<Loading />}><MapPage /></Suspense>} />
            <Route path="shajara" element={<Suspense fallback={<Loading />}><TreePage /></Suspense>} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </PrefsProvider>
  </React.StrictMode>,
);
