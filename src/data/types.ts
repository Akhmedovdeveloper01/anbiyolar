// data/schema.json ga mos tiplar. Sxema o'zgarsa, bu fayl ham yangilanadi.

export type Grade = 'quran' | 'sahih' | 'hasan' | 'zaif' | 'isroiliyyot' | 'ixtilofli';
export type BookCode = 'suhuf' | 'tavrot' | 'zabur' | 'injil' | 'quran';
export type Status = 'empty' | 'draft' | 'review' | 'approved';

export interface LocalizedName { uz: string; ar: string }

export interface SourceQuran {
  type: 'quran'; surah: number; ayah_from: number; ayah_to: number | null; ref: string; verified: boolean;
}
export interface SourceHadith {
  type: 'hadith';
  collection: string; collection_other?: string;
  book: string | null; chapter: string | null; number: string | null; numbering: string;
  narrator: string | null;
  authenticity: { grade: string; by: string; note?: string };
  ref?: string; verified: boolean;
}
export interface SourceBook {
  type: 'tafsir' | 'tarix'; work: string; author: string;
  edition: string | null; volume: string | null; page: string | null; on_ayah: string | null;
  ref?: string; verified: boolean;
}
export type Source = SourceQuran | SourceHadith | SourceBook;

export interface View {
  position: string; held_by: string[]; evidence?: string; grade: Grade; sources: Source[]; needs_source?: boolean;
}
export interface Claim {
  id?: string; text: string; grade: Grade; sources: Source[];
  needs_source?: boolean; approximate?: boolean; note?: string; views?: View[];
}
export interface Ayah {
  surah: number; surah_name: string; ayah_from: number; ayah_to: number | null;
  arabic: string | null; arabic_source: 'tanzil-uthmani' | 'pending';
  translation: string | null; translation_source: string; topic?: string; verified: boolean;
}
export interface HadithEntry {
  text: string; arabic: string | null; grade: 'sahih' | 'hasan'; source: SourceHadith; also_in?: SourceHadith[]; note?: string;
}
export interface Bibliography { key: string; title: string; author?: string; edition?: string }

export interface ProphetFile {
  id: string; name: LocalizedName; honorific: string; status: Status; updated?: string;
  sections: {
    identity: { titles: Claim[]; quran_mentions: { count: number | null; method: string; verified: boolean } };
    lineage: { nasab: Claim[]; place: Claim[]; region_ids?: string[]; people: Claim[] };
    era: { relative: Claim[]; after?: string[]; before?: string[]; contemporaries?: string[] };
    dawah: { message: Claim[]; response: Claim[] };
    miracles: Claim[];
    events: { title: string; claims: Claim[] }[];
    scripture: { books: BookCode[]; claims: Claim[] };
    ayat: Ayah[];
    hadiths: HadithEntry[];
    lessons: Claim[];
    disputed: Claim[];
    bibliography: Bibliography[];
  };
}

export interface IndexEntry {
  id: string; category: 'prophet' | 'disputed'; order: number | null;
  order_disputed?: boolean; order_note?: Claim;
  name: LocalizedName; honorific: string; ulul_azm?: boolean; books?: BookCode[];
  region_ids?: string[]; file: string; status: Status;
}
export interface IndexFile {
  version: number;
  filters: Record<string, Claim>;
  books: Record<BookCode, { uz: string; ar: string; basis: Claim }>;
  entries: IndexEntry[];
}

export interface IntroFile { sections: { id: string; title: string; claims: Claim[] }[] }

export interface DisputedFile {
  id: string; name: LocalizedName; status: Status;
  summary: Claim[]; question: string; views: View[];
  ayat?: Ayah[]; hadiths?: HadithEntry[]; weak_reports?: Claim[]; bibliography: Bibliography[];
}

export interface Region {
  id: string; name: LocalizedName;
  geometry: { type: 'circle'; center: [number, number]; radius_km: number };
  approximate: boolean; basis: Claim; prophets?: string[];
}
export interface RegionsFile { regions: Region[] }

export type Relation = 'father_of' | 'brother_of' | 'descendant_of' | 'nephew_of' | 'relative_of';
export interface LineageLink { from: string; to: string; relation: Relation; basis: Claim }
export interface LineageFile { links: LineageLink[] }
