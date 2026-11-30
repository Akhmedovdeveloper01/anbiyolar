import type { Grade } from './types';

export const GRADES: Record<Grade, { icon: string; label: string; desc: string }> = {
  quran:       { icon: '🟢', label: "Qur'on",         desc: 'Oyat bilan tasdiqlangan' },
  sahih:       { icon: '🟢', label: 'Sahih',          desc: 'Sahih hadis bilan tasdiqlangan' },
  hasan:       { icon: '🟡', label: 'Hasan / tafsir', desc: 'Ishonchli, lekin birinchi darajali emas' },
  zaif:        { icon: '🟠', label: 'Zaif',           desc: 'Sanadi zaif rivoyat, faqat izoh sifatida' },
  isroiliyyot: { icon: '🔴', label: 'Isroiliyyot',    desc: "Ahli kitobdan olingan, ishonib bo'lmaydi" },
  ixtilofli:   { icon: '⚪', label: 'Ixtilofli',      desc: 'Ulamolar orasida kelishmovchilik bor' },
};

export const STRICT_GRADES: ReadonlySet<Grade> = new Set(['quran', 'sahih']);
