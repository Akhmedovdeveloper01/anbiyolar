import type { HadithEntry } from '../data/types';
import { GradeBadge } from './GradeBadge';
import { SourceList } from './SourceRef';

export function HadithCard({ hadith }: { hadith: HadithEntry }) {
  return (
    <article className="hadith">
      <GradeBadge grade={hadith.grade} />
      {hadith.arabic && <p className="arabic" lang="ar" dir="rtl">{hadith.arabic}</p>}
      <p className="hadith-text">{hadith.text}</p>
      {hadith.note && <p className="claim-note">{hadith.note}</p>}
      <SourceList sources={[hadith.source, ...(hadith.also_in ?? [])]} />
    </article>
  );
}
