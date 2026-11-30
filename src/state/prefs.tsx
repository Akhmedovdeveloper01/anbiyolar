// Foydalanuvchi sozlamalari: tema va "Faqat Qur'on va sahih" rejimi. localStorage da saqlanadi.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Theme = 'light' | 'dark';
interface Prefs { theme: Theme; setTheme: (t: Theme) => void; strict: boolean; setStrict: (v: boolean) => void }

const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* saqlab bo'lmadi — e'tiborsiz */ } };

const systemTheme = (): Theme =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const Ctx = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => (read('anbiyolar:theme') as Theme) || systemTheme());
  const [strict, setStrictState] = useState(() => read('anbiyolar:strict') === '1');

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  const setTheme = (t: Theme) => { setThemeState(t); write('anbiyolar:theme', t); };
  const setStrict = (v: boolean) => { setStrictState(v); write('anbiyolar:strict', v ? '1' : '0'); };

  return <Ctx.Provider value={{ theme, setTheme, strict, setStrict }}>{children}</Ctx.Provider>;
}

export function usePrefs() {
  const c = useContext(Ctx);
  if (!c) throw new Error('PrefsProvider yo\'q');
  return c;
}

export function useTitle(title: string) {
  useEffect(() => { document.title = title; }, [title]);
}
