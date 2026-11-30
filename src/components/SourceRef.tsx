import type { Source } from '../data/types';
import { Text } from './Text';

function label(s: Source): string {
  switch (s.type) {
    case 'quran':
      return `${s.ref} (${s.surah}:${s.ayah_from}${s.ayah_to ? '–' + s.ayah_to : ''})`;
    case 'hadith': {
      const name = s.collection === 'Boshqa' ? s.collection_other ?? 'Boshqa' : s.collection;
      const parts = [name, s.book, s.number ? `№ ${s.number}` : null, s.narrator ? `roviy: ${s.narrator}` : null];
      return parts.filter(Boolean).join(' · ');
    }
    default:
      return [s.author, `«${s.work}»`, s.on_ayah ? `${s.on_ayah} tafsiri` : null, s.volume && `${s.volume}-jild`, s.page && `${s.page}-bet`]
        .filter(Boolean).join(', ');
  }
}

export function SourceRef({ source }: { source: Source }) {
  return (
    <li className={`src src-${source.type}`}>
      <Text>{label(source)}</Text>
      {source.type === 'hadith' && (
        <span className="src-meta">
          {' '}— baho: {source.authenticity.grade} (<Text>{source.authenticity.by}</Text>)
          {!source.number && source.ref && <> · <Text>{source.ref}</Text></>}
        </span>
      )}
      {!source.verified && <span className="unverified" title="Raqam yoki matn hali tekshirilmagan">tekshirilmagan</span>}
    </li>
  );
}

export function SourceList({ sources }: { sources: Source[] }) {
  if (!sources.length) return null;
  return <ul className="sources" aria-label="Manbalar">{sources.map((s, i) => <SourceRef key={i} source={s} />)}</ul>;
}
