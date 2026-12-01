import { useEffect, useState } from 'react';

/** CSS media query holatini kuzatadi (masalan, telefon kengligi). */
export function useMediaQuery(query: string): boolean {
  const get = () => typeof matchMedia !== 'undefined' && matchMedia(query).matches;
  const [match, setMatch] = useState(get);
  useEffect(() => {
    const m = matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return match;
}
