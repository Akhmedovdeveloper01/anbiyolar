import { useEffect, useState } from 'react';

/** Promise natijasini kutadi; undefined — yuklanmoqda, null — topilmadi. */
export function useAsync<T>(fn: () => Promise<T | null>, deps: unknown[]): T | null | undefined {
  const [value, setValue] = useState<T | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    setValue(undefined);
    fn().then((v) => live && setValue(v)).catch(() => live && setValue(null));
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return value;
}
