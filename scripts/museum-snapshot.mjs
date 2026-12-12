import assert from 'node:assert/strict';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const output = process.argv[2] ?? 'dist';
const records = JSON.parse(await readFile(new URL('../src/artifacts.json', import.meta.url), 'utf8')).filter(record => record.id.startsWith('aic-'));
const ids = records.map(record => record.museumId).join(',');
const fields = 'id,main_reference_number,date_display,date_start,date_end,place_of_origin,medium_display,dimensions,image_id,is_public_domain,thumbnail,credit_line';
const backup = JSON.parse(await readFile(new URL('./chicago/catalog.json', import.meta.url), 'utf8')).data;
const cached = new Map(backup.map(item => [item.id, item]));
let data = backup;
if (!process.argv.includes('--offline')) {
  try {
    const response = await fetch(`https://api.artic.edu/api/v1/artworks?ids=${ids}&limit=100&fields=${fields}`, { signal: AbortSignal.timeout(20000) });
    assert.ok(response.ok, `AIC catalog HTTP ${response.status}`);
    const catalog = await response.json();
    assert.ok(Array.isArray(catalog.data) && catalog.data.length, 'AIC returned no records');
    data = catalog.data;
  } catch (error) {
    console.warn('Using the verified Chicago inventory:', error.message);
  }
}
const inventory = new Map(data.map(item => [item?.id, item]));
for (const record of records) {
  const item = inventory.get(record.museumId) ?? cached.get(record.museumId);
  assert.ok(item, `Missing ${record.id}`);
  assert.equal(item.main_reference_number, record.accession, record.id);
  inventory.set(record.museumId, item);
}
const target = join(output, 'museum');
await mkdir(target, { recursive: true });
let photos = 0;
let eligible = 0;
const imageProblems = new Map();
const noteProblem = (problem) => imageProblems.set(problem, (imageProblems.get(problem) ?? 0) + 1);
async function saveRecord(record) {
  const item = { ...inventory.get(record.museumId) };
  delete item.local_image;
  if (item.is_public_domain !== true || !/^[a-f0-9-]{36}$/i.test(item.image_id ?? '')) return item;
  eligible++;
  const saved = cached.get(record.museumId);
  if (saved?.is_public_domain === true && saved.image_id === item.image_id &&
      saved.main_reference_number === record.accession && saved.local_image === `museum/${record.id}.jpg`) {
    const name = `${record.id}.jpg`;
    const jpeg = await readFile(new URL('./chicago/' + name, import.meta.url));
    assert(jpeg.length > 500 && jpeg[0] === 255 && jpeg[1] === 216 && jpeg.at(-2) === 255 && jpeg.at(-1) === 217, record.id);
    await writeFile(join(target, name), jpeg);
    photos++;
    return { ...item, local_image: saved.local_image };
  }
  if (process.argv.includes('--offline')) return item;
  const url = `https://www.artic.edu/iiif/2/${item.image_id}/full/843,/0/default.jpg`;
  try {
    let image;
    for (const size of [843, 400]) {
      image = await fetch(url.replace('/843,/', `/${size},/`), {
        headers: { Accept: 'image/jpeg' },
        signal: AbortSignal.timeout(12000),
      });
      if (image.ok || ![429, 503].includes(image.status)) break;
      await image.body?.cancel();
      await new Promise(resolve => setTimeout(resolve, 750));
    }
    if (!image?.ok) { noteProblem(`HTTP ${image?.status ?? 'unavailable'}`); return item; }
    if (image.headers.get('content-type')?.split(';')[0].trim() !== 'image/jpeg') {
      noteProblem('Unexpected image content type');
      return item;
    }
    const bytes = new Uint8Array(await image.arrayBuffer());
    if (bytes.length <= 4 || bytes.length >= 4_000_000 || bytes[0] !== 255 || bytes[1] !== 216
      || bytes.at(-2) !== 255 || bytes.at(-1) !== 217) {
      noteProblem('Invalid JPEG response');
      return item;
    }
    const name = `${record.id}.jpg`;
    await writeFile(join(target, name), bytes);
    photos++;
    return { ...item, local_image: 'museum/' + name };
  } catch (error) {
    noteProblem(error.name === 'TimeoutError' ? 'Request timeout' : 'Fetch error');
    return item;
  }
}
const snapshot = [];
for (let index = 0; index < records.length; index += 4) {
  snapshot.push(...await Promise.all(records.slice(index, index + 4).map(saveRecord)));
}
await writeFile(join(target, 'catalog.json'), JSON.stringify({ data: snapshot }) + '\n');
const message = `AIC snapshot: ${snapshot.length} records, ${photos} of ${eligible} eligible CC0 photographs available locally.`;
console.log(process.env.GITHUB_ACTIONS ? `::notice title=Museum snapshot::${message}` : message);
if (imageProblems.size) {
  const problems = [...imageProblems].map(([problem, count]) => `${problem} (${count})`).join(', ');
  console.warn(process.env.GITHUB_ACTIONS ? `::warning title=Museum photograph availability::${problems}` : problems);
}
