import { PLACEHOLDER } from '../data/load';

/** Matndagi [Manba tekshirilishi kerak] belgisini ajratib ko'rsatadi. */
export function Text({ children }: { children: string }) {
  const parts = children.split(PLACEHOLDER);
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <mark className="ph">{PLACEHOLDER}</mark>}
        </span>
      ))}
    </>
  );
}
