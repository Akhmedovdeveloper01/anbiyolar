// Ma'lumotlarni /data/schema.json bo'yicha tekshiradi + o'zaro havolalar mosligini tekshiradi.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const DATA = join(dirname(fileURLToPath(import.meta.url)), '..', 'data');
const schema = JSON.parse(readFileSync(join(DATA, 'schema.json'), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
ajv.addSchema(schema);
const v = (def) => ajv.getSchema(`${schema.$id}#/$defs/${def}`);

let errors = 0, checked = 0;
const fail = (file, msg) => { errors++; console.error(`✗ ${file}: ${msg}`); };
const load = (rel) => JSON.parse(readFileSync(join(DATA, rel), 'utf8'));

function check(rel, def) {
  if (!existsSync(join(DATA, rel))) return null;
  let doc;
  try { doc = load(rel); } catch (e) { fail(rel, `JSON xato: ${e.message}`); return null; }
  checked++;
  const validate = v(def);
  if (!validate(doc)) for (const e of validate.errors) fail(rel, `${e.instancePath || '/'} ${e.message}`);
  return doc;
}

const index = check('index.json', 'indexFile');
check('intro.json', 'introFile');
const regions = check('regions.json', 'regionsFile');
const lineage = check('lineage.json', 'lineageFile');

const dirs = { prophets: 'prophetFile', disputed: 'disputedFile' };
const fileIds = new Set();
for (const [dir, def] of Object.entries(dirs)) {
  if (!existsSync(join(DATA, dir))) continue;
  for (const f of readdirSync(join(DATA, dir)).filter((f) => f.endsWith('.json'))) {
    const doc = check(`${dir}/${f}`, def);
    if (doc && doc.id !== f.replace(/\.json$/, '')) fail(`${dir}/${f}`, `id "${doc.id}" fayl nomiga mos emas`);
    fileIds.add(`${dir}/${f}`);
  }
}

// O'zaro havolalar
if (index) {
  const ids = new Set(), orders = new Set();
  const regionIds = new Set((regions?.regions ?? []).map((r) => r.id));
  for (const e of index.entries) {
    if (ids.has(e.id)) fail('index.json', `takroriy id: ${e.id}`);
    ids.add(e.id);
    if (e.order != null) {
      if (orders.has(e.order)) fail('index.json', `takroriy tartib raqami: ${e.order}`);
      orders.add(e.order);
    }
    if (e.category === 'prophet' && e.order == null) fail('index.json', `${e.id}: payg'ambar uchun order majburiy`);
    if (e.status !== 'empty' && !fileIds.has(e.file)) fail('index.json', `${e.id}: ${e.file} topilmadi`);
    if (regions) for (const r of e.region_ids ?? []) if (!regionIds.has(r)) fail('index.json', `${e.id}: noma'lum hudud "${r}"`);
  }
  for (const l of lineage?.links ?? []) for (const k of ['from', 'to'])
    if (!ids.has(l[k])) fail('lineage.json', `noma'lum id: ${l[k]}`);
}

console.log(errors ? `\n${errors} ta xato (${checked} fayl tekshirildi)` : `✓ ${checked} fayl sxemaga mos`);
process.exit(errors ? 1 : 0);
