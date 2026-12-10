import { mkdir, writeFile } from 'node:fs/promises';

const userAgent = 'HaliMotifleri/1.0 (https://github.com/kaansavukduran/halimotifleri; educational museum catalog)';
const dir = 'museum-source/motif-references';
await mkdir(dir, { recursive: true });
const read = async url => await fetch(url, { signal: AbortSignal.timeout(12000), headers: { 'User-Agent': userAgent } });
const searchTerms = ['Anadolu kilim motifleri bereket elibelinde koçboynuzu', 'kilim hayat ağacı su yolu motifleri', 'Türk halı kilim dokumalarında nazar muska motif'];
const out = [];

for (const q of searchTerms) {
  const url = 'https://dergipark.org.tr/tr/search?' + new URLSearchParams({ q, section: 'articles' });
  try {
    const res = await read(url);
    if (!res.ok) throw Error('HTTP ' + res.status);
    const html = await res.text();
    const links = [...new Set([...html.matchAll(/href="((?:https:\/\/dergipark\.org\.tr)?\/tr\/pub\/[^"?#]+\/issue\/\d+\/\d+)"/g)].map(match => new URL(match[1], url).href))].slice(0, 8);
    for (const link of links) {
      if (out.some(row => row.url === link)) continue;
      const page = await read(link);
      if (!page.ok) continue;
      const body = await page.text();
      const title = body.match(/<meta\s+name="citation_title"\s+content="([^"]+)"/i)?.[1];
      const author = [...body.matchAll(/<meta\s+name="citation_author"\s+content="([^"]+)"/gi)].map(match => match[1]);
      const date = body.match(/<meta\s+name="citation_publication_date"\s+content="([^"]+)"/i)?.[1];
      const abstract = body.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1];
      if (title) out.push({ title, author, date, abstract: abstract?.slice(0, 1000), url: link });
    }
    console.log(`::notice title=DergiPark search::${q}: ${links.length} candidate articles`);
  } catch (error) {
    console.warn(`::warning title=DergiPark search::${error.message}`);
  }
}

for (const language of ['en', 'tr']) {
  const title = language === 'en' ? 'Kilim motifs' : 'Kilim';
  const url = `https://${language}.wikipedia.org/w/api.php?` + new URLSearchParams({
    action: 'query', prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: title, format: 'json', formatversion: '2',
  });
  try {
    const page = await read(url);
    const json = await page.json();
    const wiki = json.query?.pages?.[0]?.revisions?.[0]?.slots?.main?.content ?? '';
    const excerpts = wiki.split('\n').filter(line => /bereket|fertilit|elibelinde|hands.on.hips|ram.s.horn|koçboynuzu|tree of life|hayat ağacı|evil eye|muska|akrep|waterway|suyolu/i.test(line)).slice(0, 26).map(line => line.slice(0, 500));
    if (excerpts.length) out.push({ title, url: `https://${language}.wikipedia.org/wiki/${title.replaceAll(' ', '_')}`, license: 'CC BY-SA 4.0', excerpts });
  } catch (error) {
    console.warn(`::warning title=Kilim bibliography::${error.message}`);
  }
}
await writeFile(`${dir}/sources.json`, JSON.stringify(out, null, 2) + '\n');
console.log(`::notice title=Motif references::${out.length} candidate sources`);
