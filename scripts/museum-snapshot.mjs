import assert from 'node:assert/strict';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const output = process.argv[2] ?? 'dist';
const records = JSON.parse(await readFile(new URL('../src/artifacts.json', import.meta.url), 'utf8'));
const ids = records.map(record => record.museumId).join(',');
const fields = 'id,main_reference_number,date_display,date_start,date_end,place_of_origin,medium_display,dimensions,image_id,is_public_domain,thumbnail,credit_line';
const response = await fetch(`https://api.artic.edu/api/v1/artworks?ids=${ids}&limit=100&fields=${fields}`, { signal: AbortSignal.timeout(20000) });
assert.ok(response.ok, `AIC catalog HTTP ${response.status}`);
const { data } = await response.json();
assert.ok(Array.isArray(data) && data.length > 0, 'AIC returned no records');
const target = join(output, 'museum');
await mkdir(target, { recursive: true });
let photos = 0;
const snapshot = await Promise.all(records.map(async record => {
  const item = data.find(value => value.id === record.museumId);
  if (!item) return null;
  assert.equal(item.main_reference_number, record.accession, record.id);
  if (item.is_public_domain !== true || !/^[a-f0-9-]{36}$/i.test(item.image_id ?? '')) return item;
  const url = `https://www.artic.edu/iiif/2/${item.image_id}/full/843,/0/default.jpg`;
  try {
    const image = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (!image.ok || image.headers.get('content-type')?.split(';')[0] !== 'image/jpeg') return item;
    const bytes = new Uint8Array(await image.arrayBuffer());
    if (bytes.length <= 4 || bytes.length >= 4_000_000 || bytes[0] !== 255 || bytes[1] !== 216) return item;
    const name = `${record.id}.jpg`;
    await writeFile(join(target, name), bytes);
    photos++;
    return { ...item, local_image: 'museum/' + name };
  } catch (error) {
    console.warn(`Image unavailable for ${record.id}: ${error.message}`);
    return item;
  }
}));
await writeFile(join(target, 'catalog.json'), JSON.stringify({ data: snapshot.filter(Boolean) }) + '\n');
console.log(`AIC snapshot: ${snapshot.filter(Boolean).length} records, ${photos} CC0 photographs.`);
