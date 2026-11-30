import type { Ayah } from '../data/types';

export function AyahCard({ ayah }: { ayah: Ayah }) {
  const ref = `${ayah.surah}:${ayah.ayah_from}${ayah.ayah_to ? '–' + ayah.ayah_to : ''}`;
  return (
    <figure className="ayah">
      {ayah.topic && <figcaption className="ayah-topic">{ayah.topic}</figcaption>}
      {ayah.arabic ? (
        <blockquote className="arabic quran" lang="ar" dir="rtl">{ayah.arabic}</blockquote>
      ) : (
        <p className="pending">Arabcha matn hali manbadan yuklanmagan.</p>
      )}
      {ayah.translation && <p className="translation">{ayah.translation}</p>}
      <footer className="ayah-ref">
        <cite>{ayah.surah_name} surasi, {ref}</cite>
        {ayah.translation_source === 'anbiyolar-draft' && (
          <span className="tag warn" title="Mutaxassis tekshiruvidan o'tmagan">ishchi tarjima</span>
        )}
        {!ayah.verified && <span className="unverified">tekshirilmagan</span>}
      </footer>
    </figure>
  );
}
