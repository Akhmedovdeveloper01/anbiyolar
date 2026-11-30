// Ma'lumot /data papkasidagi JSON fayllardan olinadi — kodga yozilmaydi.
// Har bir payg'ambar/shaxs fayli alohida bo'lak (chunk) bo'lib, faqat ochilganda yuklanadi.
import indexJson from '../../data/index.json';
import type { DisputedFile, IndexFile, IntroFile, LineageFile, ProphetFile, RegionsFile } from './types';

export const index = indexJson as IndexFile;

const prophetLoaders = import.meta.glob<ProphetFile>('../../data/prophets/*.json', { import: 'default' });
const disputedLoaders = import.meta.glob<DisputedFile>('../../data/disputed/*.json', { import: 'default' });

export async function loadProphet(id: string): Promise<ProphetFile | null> {
  const loader = prophetLoaders[`../../data/prophets/${id}.json`];
  return loader ? loader() : null;
}
export async function loadDisputed(id: string): Promise<DisputedFile | null> {
  const loader = disputedLoaders[`../../data/disputed/${id}.json`];
  return loader ? loader() : null;
}
export const loadIntro = () => import('../../data/intro.json').then((m) => m.default as IntroFile);
export const loadRegions = () => import('../../data/regions.json').then((m) => m.default as unknown as RegionsFile);
export const loadLineage = () => import('../../data/lineage.json').then((m) => m.default as LineageFile);

export const entryById = (id: string) => index.entries.find((e) => e.id === id);
export const prophets = index.entries
  .filter((e) => e.category === 'prophet')
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
export const disputedPersons = index.entries.filter((e) => e.category === 'disputed');

export const entryPath = (id: string) => (entryById(id)?.category === 'disputed' ? `/x/${id}` : `/p/${id}`);

export const PLACEHOLDER = '[Manba tekshirilishi kerak]';
