import { mkdir, writeFile } from 'node:fs/promises';

const target = 'museum-source/commons-chronology';
const api = 'https://commons.wikimedia.org/w/api.php';
const userAgent = 'HaliMotifleri/1.0 (https://github.com/kaansavukduran/halimotifleri; educational museum catalog)';
const searches = [
  ['anadolu', 'intitle:Holbein intitle:carpet'],
  ['anadolu', 'intitle:Konya intitle:Seljuk carpet'],
  ['anadolu', 'intitle:Hereke intitle:carpet'],
  ['iran', 'intitle:Ardabil intitle:carpet'],
  ['iran', 'intitle:Wagner intitle:garden carpet'],
  ['iran', 'intitle:Qashqai intitle:rug'],
  ['kafkasya', 'intitle:dragon intitle:Caucasian carpet'],
  ['kafkasya', 'intitle:Karabagh intitle:rug'],
  ['orta-asya', 'intitle:Tekke intitle:carpet'],
  ['orta-asya', 'intitle:Turkmen intitle:carpet'],
  ['guney-asya', 'intitle:dhurrie'],
  ['guney-asya', 'intitle:Mughal intitle:carpet'],
  ['dogu-asya', 'intitle:Tibetan intitle:tiger rug'],
  ['dogu-asya', 'intitle:Ningxia intitle:carpet'],
  ['kuzey-afrika', 'intitle:Kairouan intitle:rug'],
  ['kuzey-afrika', 'intitle:Moroccan intitle:Boucherouite'],
  ['kuzey-afrika', 'intitle:Berber intitle:carpet'],
  ['avrupa', 'intitle:Axminster intitle:carpet'],
  ['avrupa', 'intitle:Aubusson intitle:carpet'],
  ['amerika', 'intitle:Navajo intitle:Eye-Dazzler'],
  ['amerika', 'intitle:Chimayo intitle:rug'],
];
const files = new Map();
await mkdir(target, { recursive: true });
for (const [region, search] of searches) {
  try {
    const parameters = new URLSearchParams({
      action: 'query', generator: 'search', gsrnamespace: '6', gsrlimit: '16', gsrsearch: search,
      prop: 'imageinfo|revisions', rvprop: 'content', rvslots: 'main', iiprop: 'url|extmetadata|mime|size', iiurlwidth: '1280', format: 'json', formatversion: '2',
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
        files.set(page.pageid, { id: page.pageid, name, title: page.title, region, source: info.descriptionurl, original: info.url, license, metadata: meta, sourceText: page.revisions?.[0]?.slots?.main?.content?.slice(0,8000) });
        if (++count === 3) break;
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
