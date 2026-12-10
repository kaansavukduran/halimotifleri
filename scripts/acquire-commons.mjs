import { mkdir, writeFile } from 'node:fs/promises';

const target = 'museum-source/commons-types';
const api = 'https://commons.wikimedia.org/w/api.php';
const userAgent = 'HaliMotifleri/1.0 (https://github.com/kaansavukduran/halimotifleri; educational museum catalog)';
const searches = [
  ['avrupa', 'intitle:rya carpet OR rug'],
  ['avrupa', 'intitle:ryijy'],
  ['amerika', 'intitle:Zapotec rug OR carpet'],
  ['amerika', 'intitle:Mexican intitle:rug'],
  ['amerika', 'intitle:Peruvian intitle:carpet OR intitle:rug'],
  ['kuzey-afrika', 'intitle:Rabat intitle:carpet'],
  ['kuzey-afrika', 'intitle:Beni intitle:Ourain rug'],
  ['kuzey-afrika', 'intitle:Kairouan carpet'],
  ['orta-asya', 'intitle:Tekke rug OR carpet'],
  ['orta-asya', 'intitle:Pazyryk carpet'],
  ['kafkasya', 'intitle:Shirvan intitle:kilim'],
  ['guney-asya', 'intitle:dhurrie rug'],
];
const files = new Map();
await mkdir(target, { recursive: true });
for (const [region, search] of searches) {
  try {
    const parameters = new URLSearchParams({
      action: 'query', generator: 'search', gsrnamespace: '6', gsrlimit: '16', gsrsearch: search,
      prop: 'imageinfo', iiprop: 'url|extmetadata|mime|size', iiurlwidth: '1280', format: 'json', formatversion: '2',
    });
    const response = await fetch(`${api}?${parameters}`, { headers: { 'User-Agent': userAgent }, signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const body = await response.json();
    let count = 0;
    for (const page of body.query?.pages ?? []) {
      if (files.has(page.pageid)) continue;
      const info = page.imageinfo?.[0];
      const meta = info?.extmetadata;
      const license = meta?.LicenseShortName?.value;
      if (!info?.url || !meta || !/^(public domain|cc0|cc by(?:-sa)? [234]\.\d)$/i.test(license ?? '')) continue;
      if (!['image/jpeg', 'image/png'].includes(info.mime) || /flags?|gallery view|carpet shop/i.test(page.title)) continue;
      const link = info.size < 4_000_000 ? info.url : info.thumburl;
      if (!link?.startsWith('https://upload.wikimedia.org/')) continue;
      try {
        const image = await fetch(link, { headers: { 'User-Agent': userAgent }, signal: AbortSignal.timeout(6000) });
        if (!image.ok || !/^image\/(jpeg|png)/i.test(image.headers.get('content-type') ?? '')) continue;
        const bytes = new Uint8Array(await image.arrayBuffer());
        if (bytes.length < 1000 || bytes.length > 5_000_000) continue;
        const name = `commons-${page.pageid}.${info.mime === 'image/png' ? 'png' : 'jpg'}`;
        await writeFile(`${target}/${name}`, bytes);
        files.set(page.pageid, { id: page.pageid, name, title: page.title, region, source: info.descriptionurl, original: info.url, license, metadata: meta });
        if (++count === 4) break;
      } catch {
        continue;
      }
    }
    console.log(`::notice title=Commons search::${search}: ${count} photos`);
  } catch (error) {
    console.warn(`::warning title=Commons search::${search}: ${error.message}`);
  }
}
if (files.size) await writeFile(`${target}/catalog.json`, JSON.stringify([...files.values()], null, 2) + '\n');
