import { pairLink, pairStudies } from './pair-studies';
import { searchText } from './rug-search';
import { archiveStudies } from './archive-studies';
import { regions } from './content';
import { asset, escape, sourceLink } from './dom';
import { getRecord } from './museum';
import { regionalTypes } from './regional-types';
import { imageTag, normalizeSearch } from './exhibits';

const pageSize = 36;
const rows = regions.flatMap(region => {
  const selected = regionalTypes[region.id].map(type => {
    const record = getRecord(type.artifact)!;
    return {
      ...type, region, href: '#/eser/' + record.id, source: record.source,
      photo: imageTag(record.image!, false), description: type.reading || type.technique || '',
      details: [type.material,type.technique,record.details?.place].join(' '), archived: false,
    };
  });
  const studies = archiveStudies.filter(type=>type.area===region.title).map(type=>({
    ...type, region, href: '#/koleksiyon/' + type.artifact,
    photo: `<img src="${asset('archive/' + type.artifact + '.webp')}" alt="${escape(type.name)}" loading="lazy" decoding="async">`,
    description: type.reading, details: type.reading, archived: true,
  }));
  return [...selected,...studies].map(type=>{
    const path = { bolge: region.title, yore: type.tradition, grup: type.family, tur: type.subtype };
    const words = normalizeSearch([...Object.values(path), type.name, type.details].join(' '));
    return {path,words: words + ' ' + searchText(words),type};
  });
});
const levels = { bolge: 'Bölge', yore: 'Yöre veya gelenek', grup: 'Halı grubu', tur: 'Alt tür veya desen' };
type Level = keyof typeof levels;

export function mountTypes(root: HTMLElement, query: URLSearchParams) {
  root.innerHTML = `<a class="back-link" href="#/atlas">← Dünya Halı Atlası</a>
    <div class="section-heading browse-heading"><div><h1>Halı türleri</h1>
    <p>Yöre adları dokuma geleneğini, buluntu yerini veya müzenin atfını gösterebilir.</p>
    <a class="text-link study-archive" href="#/koleksiyon?gorsel=${encodeURIComponent('Açıklamalı fotoğraflar')}">${archiveStudies.length} açıklamalı eseri arşivde incele</a></div></div>
    <details class="study-pairs"><summary>İki halıyı yan yana oku</summary>
      <ul>${pairStudies.map(pair=>`<li><a href="${pairLink(pair)}">${escape(pair.title)}</a></li>`).join('')}</ul>
    </details>
    <form class="gallery-filters type-filters"><label>Tür, malzeme veya yöre ara<input type="search" enterkeyhint="search" name="ara" placeholder="Hereke, Holbein, şırdak…" value="${escape(query.get('ara') ?? '')}"></label>
      ${Object.entries(levels).map(([key, label]) => `<label>${label}<select name="${key}"></select></label>`).join('')}
      <label>İnceleme biçimi<select name="incele"><option value="">Tümü</option>
      <option value="motif">İşaretli motifler</option><option value="arsiv">Arşivden okumalar</option></select></label>
      <a href="#/turler" class="button secondary">Seçimleri temizle</a>
    </form>
    <p role="status"></p><div class="type-index"></div>
    <nav class="archive-pages" aria-label="Tür dizini sayfaları"></nav>`;
  const form = root.querySelector('form')!;
  function render(initial = false) {
    if (!initial) query.delete('sayfa');
    const mode = form.elements.namedItem('incele') as HTMLSelectElement;
    mode.value = query.get('incele') || '';
    if (!mode.value) { mode.value = ''; query.delete('incele'); }
    let filtered = mode.value ? rows.filter(r => r.type.archived === (mode.value==='arsiv')) : rows;
    for (const key of Object.keys(levels) as Level[]) {
      const values = [...new Set(filtered.map(r => r.path[key]))].sort((a,b) => a.localeCompare(b, 'tr'));
      const select = form.elements.namedItem(key) as HTMLSelectElement;
      select.replaceChildren(new Option('Tümü', ''), ...values.map(v => new Option(v, v)));
      const value = query.get(key);
      if (value && values.includes(value)) {
        select.value = value;
        filtered = filtered.filter(r => r.path[key] === value);
      } else query.delete(key);
    }
    const terms = searchText(normalizeSearch(query.get('ara') || '')).trim().split(/\s+/);
    filtered = filtered.filter(r => terms.every(t => r.words.includes(t)));
    form.querySelector<HTMLAnchorElement>('a')!.hidden = !Array.from(new FormData(form).values()).some(Boolean);
    const pages = Math.ceil(filtered.length / pageSize);
    const page = Math.max(1, Math.min(pages, Math.trunc(Number(query.get('sayfa'))) || 1));
    if (page===1) query.delete('sayfa');
    else query.set('sayfa',String(page));
    const start = (page-1)*pageSize;
    const visible = filtered.slice(start,start+pageSize);
    root.querySelector<HTMLElement>('.archive-pages')!.innerHTML = pages < 2 ? '' :
      Array.from({length: pages}, (_,index)=>{
        const target = new URLSearchParams(query);
        if (index===0) target.delete('sayfa');
        else target.set('sayfa',String(index+1));
        const href = '#/turler' + (target.size ? '?' + escape(target.toString()) : '');
        return `<a class="chip" aria-label="Sayfa ${index+1}" ${index+1===page?'aria-current="page"':''} href="${href}">${index+1}</a>`;
      }).join('');
    root.querySelector('[role=status]')!.textContent = filtered.length
      ? `${filtered.length} fotoğraflı örnek · ${new Set(filtered.map(r => r.path.grup)).size} grup` +
        (pages>1 ? ` · ${start+1}–${start+visible.length} gösteriliyor` : '')
      : 'Örnek bulunamadı. Seçimleri temizleyerek diğer yörelere bakabilirsin.';
    root.querySelector('.type-index')!.innerHTML = visible.map(({ path, type }) => `
      <article><a href="${type.href}">${type.photo}</a>
      <div><p class="kicker">${escape([...new Set([path.bolge,path.yore])].join(' · '))}</p>
      <h2><a href="${type.href}">${escape(type.name)}</a></h2>
      <p>${escape(path.grup)} · ${escape(path.tur)}</p>
      <p>${escape(type.description)}</p>
      <div class="text-link">${type.archived
        ? `<a href="${type.href}">Arşivde incele</a>`
        : `<a href="#/atlas?bolge=${type.region.id}&amp;aile=${encodeURIComponent(type.family)}">Gruptaki örnekler</a>`} · ${sourceLink(type.source,'Kaynak')}</div></div></article>`).join('');
    history.replaceState(initial ? history.state : null,'','#/turler' + (query.size ? '?' + query : ''));
  }
  form.onsubmit = e => {
    e.preventDefault();
    const bar = root.querySelector<HTMLElement>('.result-tools')!;
    bar.tabIndex = -1;
    bar.focus({preventScroll:true});
    bar.scrollIntoView();
  };
  form.oninput = e => {
    const input = e.target as HTMLInputElement;
    if (input.value) query.set(input.name, input.value);
    else query.delete(input.name);
    render();
  };
  render(true);
}
