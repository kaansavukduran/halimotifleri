import { mkdir, writeFile } from 'node:fs/promises';

const base = 'https://openaccess-api.clevelandart.org/api/artworks/';
const searches = ['carpet', 'rug', 'kilim', 'Navajo'];
const targetRegion = /china|tibet|japan|korea|egypt|morocco|tunisia|algeria|north africa/i;
const media = new Map();
await mkdir('museum-source/global', { recursive: true });
for (const query of searches) {
  let count = 0;
  const url = new URL(base);
  url.search = new URLSearchParams({ q: query, cc0: '1', has_image: '1', limit: '100' });
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(`Museum catalog returned ${response.status}`);
  const catalog = await response.json();
  for (const record of catalog.data ?? []) {
    const photo = record.images?.web?.url;
    if (record.share_license_status !== 'CC0' || !photo || media.has(record.id)) continue;
    if (query !== 'Navajo' && !targetRegion.test((record.culture ?? []).join(' '))) continue;
    if (!/\b(carpet|rug|kilim|blanket)\b/i.test(record.title) || /design for|miniature|bowl|porcelain/i.test(record.title)) continue;
    if (!Number.isInteger(record.id) || !/^https:\/\/openaccess-cdn\.clevelandart\.org\//.test(photo)) continue;
    let image;
    try {
      image = await fetch(photo, { signal: AbortSignal.timeout(15000) });
    } catch {
      continue;
    }
    if (!image.ok || !image.headers.get('content-type')?.startsWith('image/jpeg')) continue;
    const bytes = new Uint8Array(await image.arrayBuffer());
    if (bytes.length < 1000 || bytes.length > 4_000_000 || bytes[0] !== 255 || bytes[1] !== 216) continue;
    const name = `cma-${record.id}.jpg`;
    await writeFile(`museum-source/global/${name}`, bytes);
    media.set(record.id, {
      id: record.id, title: record.title, accession: record.accession_number,
      place: (record.culture ?? []).join('; '), date: record.creation_date,
      start: record.creation_date_earliest, end: record.creation_date_latest,
      medium: record.technique, dimensions: record.measurements,
      credit: record.creditline, source: record.url,
      description: record.description, license: record.share_license_status, photo, name,
    });
    if (++count === 5) break;
  }
  console.log(`::notice title=Museum search::${query}: ${count} credited photographs`);
}
if (media.size === 0) throw new Error('No eligible photographs could be downloaded');
await writeFile('museum-source/global/catalog.json', JSON.stringify([...media.values()], null, 2) + '\n');
console.log(`::notice title=Cleveland Museum collection::${media.size} CC0 rug photographs verified.`);
