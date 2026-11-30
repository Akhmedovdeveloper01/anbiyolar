import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Sahifa almashganda yuqoriga qaytaradi va fokusni asosiy mazmunga o'tkazadi (ekran o'quvchilar uchun). */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);
  return null;
}
