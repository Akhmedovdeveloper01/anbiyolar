import type { ReactNode } from 'react';

export function Section({ id, n, title, children, tone }: { id: string; n: number; title: string; children: ReactNode; tone?: 'warn' }) {
  return (
    <section id={id} className={`section ${tone ? 'section-' + tone : ''}`} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}><span className="sec-n" aria-hidden="true">{n}</span>{title}</h2>
      {children}
    </section>
  );
}
