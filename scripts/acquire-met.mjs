import { mkdir, writeFile } from 'node:fs/promises';

const api = 'https://collectionapi.metmuseum.org/public/collection/v1';
const dir = 'museum-source/met';
const places = ['China', 'Tibet', 'Egypt', 'Morocco', 'Tunisia'];
const artworks = new Map();
await mkdir(dir, { recursive: true });

async function read(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(9000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

await Promise.all(places.map(async place => {
  try {
    const parameters = new URLSearchParams({ q: 'carpet', geoLocation: place, hasImages: 'true', isPublicDomain: 'true' });
    const { objectIDs } = await read(`${api}/search?${parameters}`);
    const matches = (objectIDs ?? []).slice(0, 28);
    let count = 0;
    for (let index = 0; index < matches.length && count < 4; index += 4) {
      const records = await Promise.allSettled(matches.slice(index, index + 4).map(id => read(`${api}/objects/${id}`)));
      for (const outcome of records) {
        if (outcome.status !== 'fulfilled') continue;
        const item = outcome.value;
        if (artworks.has(item.objectID) || item.isPublicDomain !== true || !/\b(carpet|rug|kilim)\b/i.test(item.title)) continue;
        if (!item.primaryImageSmall?.startsWith('https://images.metmuseum.org/')) continue;
        try {
          const image = await fetch(item.primaryImageSmall, { signal: AbortSignal.timeout(9000) });
          if (!image.ok || !image.headers.get('content-type')?.startsWith('image/jpeg')) continue;
          const bytes = new Uint8Array(await image.arrayBuffer());
          if (bytes.length <= 1000 || bytes.length > 4_000_000 || bytes[0] !== 255 || bytes[1] !== 216) continue;
          artworks.set(item.objectID, { ...item, searchRegion: place });
          await writeFile(`${dir}/met-${item.objectID}.jpg`, bytes);
          count++;
        } catch {
          // Continue to the next public-domain candidate.
        }
      }
    }
    console.log(`::notice title=Met collection search::${place}: ${count} public-domain rug photographs`);
  } catch (error) {
    console.warn(`::warning title=Met collection search::${place}: ${error.message}`);
  }
}));
if (artworks.size) await writeFile(`${dir}/catalog.json`, JSON.stringify([...artworks.values()], null, 2) + '\n');
