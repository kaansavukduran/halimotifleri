import { mkdir, writeFile } from 'node:fs/promises';

const origin = 'https://veganturkiye.com/';
const dir = 'museum-source/logo';
try {
  const page = await fetch(origin, { signal: AbortSignal.timeout(12000) });
  if (!page.ok) throw new Error(`HTTP ${page.status}`);
  const resolved = new URL(page.url);
  if (!['veganturkiye.com', 'www.veganturkiye.com'].includes(resolved.hostname)) throw new Error('Unexpected redirect hostname');
  const html = await page.text();
  const title = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1].trim();
  const candidates = [...html.matchAll(/<img\b[^>]*\b(?:src|data-src)=["']([^"']+)["'][^>]*>/gi)]
    .filter(match => /logo|brand/i.test(match[0]))
    .map(match => match[1].replaceAll('&amp;', '&'));
  const urls = [...new Set(candidates)].slice(0, 4);
  if (!urls.length) throw new Error('No logo image in the document');
  await mkdir(dir, { recursive: true });
  const images = [];
  for (const candidate of urls) {
    const url = new URL(candidate, resolved);
    if (url.protocol !== 'https:') continue;
    const image = await fetch(url, { signal: AbortSignal.timeout(7000) });
    const subtype = image.headers.get('content-type')?.match(/^image\/(png|jpeg|webp|svg\+xml)/)?.[1];
    if (!image.ok || !subtype) continue;
    const bytes = new Uint8Array(await image.arrayBuffer());
    if (bytes.length > 200_000 || bytes.length < 80) continue;
    const file = `candidate-${images.length + 1}.${subtype === 'svg+xml' ? 'svg' : subtype}`;
    await writeFile(`${dir}/${file}`, bytes);
    images.push({ file, url: url.href });
  }
  await writeFile(`${dir}/source.json`, JSON.stringify({ title, site: resolved.href, images }, null, 2));
  console.log(`::notice title=Logo source::${images.length} candidate images from the named site`);
} catch (error) {
  console.warn(`::warning title=Logo source::${error.message}`);
}
