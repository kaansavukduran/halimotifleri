import { regions } from './content';
import { escape, sourceLink } from './dom';
import { getRecord } from './museum';
import { regionalTypes } from './regional-types';
import { imageTag, normalizeSearch } from './exhibits';

const rows = regions.flatMap(region => regionalTypes[region.id].map(type => {
  const record = getRecord(type.artifact)!;
  const path = { bolge: region.title, yore: type.tradition, grup: type.family, tur: type.subtype };
  const words = normalizeSearch([...Object.values(path), type.name, type.material, type.technique, record.details?.place].join(' '));
  return { path, words, type, record, region };
}));
const levels = { bolge: 'Bölge', yore: 'Yöre veya gelenek', grup: 'Halı grubu', tur: 'Alt tür veya desen' };
type Level = keyof typeof levels;

export function mountTypes(root: HTMLElement, query: URLSearchParams) {
  root.innerHTML = `<a class="back-link" href="#/atlas">← Dünya Halı Atlası</a>
    <div class="section-heading"><div><h1>Halı türleri</h1>
    <p>Bir yörede dokunan farklı desenleri ya da aynı desenin başka bölgelerdeki örneklerini incele. Yöre adları bazen bir geleneği, buluntu yerini veya müzenin atfını belirtir.</p></div></div>
    <form class="gallery-filters"><label>Tür, malzeme veya yöre ara<input type="search" name="ara" placeholder="Hereke, Holbein, şırdak…" value="${escape(query.get('ara') ?? '')}"></label>
      ${Object.entries(levels).map(([key, label]) => `<label>${label}<select name="${key}"></select></label>`).join('')}
      <a href="#/turler" class="button secondary">Seçimleri temizle</a>
    </form>
    <p role="status"></p><div class="type-index"></div>`;
  const form = root.querySelector('form')!;
  function render() {
    let filtered = rows;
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
    const terms = normalizeSearch(query.get('ara') || '').trim().split(/\s+/);
    filtered = filtered.filter(r => terms.every(t => r.words.includes(t)));
    root.querySelector('[role=status]')!.textContent = filtered.length
      ? `${filtered.length} fotoğraflı örnek · ${new Set(filtered.map(r => r.path.grup)).size} grup`
      : 'Örnek bulunamadı. Seçimleri temizleyerek diğer yörelere bakabilirsin.';
    root.querySelector('.type-index')!.innerHTML = filtered.map(({ path, type, record, region }) => `
      <article><a href="#/eser/${record.id}">${imageTag(record.image!, false)}</a>
      <div><p class="kicker">${escape(path.bolge)} · ${escape(path.yore)}</p>
      <h2><a href="#/eser/${record.id}">${escape(type.name)}</a></h2>
      <p>${escape(path.grup)} · ${escape(path.tur)}</p>
      <p>${escape(type.reading || type.technique || '')}</p>
      <div class="text-link"><a href="#/atlas?bolge=${region.id}&amp;aile=${encodeURIComponent(type.family)}">Gruptaki örnekler</a> · ${sourceLink(record.source,'Kaynak')}</div></div></article>`).join('');
    history.replaceState(null,'','#/turler' + (query.size ? '?' + query : ''));
  }
  form.onsubmit = e => e.preventDefault();
  form.oninput = e => {
    const input = e.target as HTMLInputElement;
    if (input.value) query.set(input.name, input.value);
    else query.delete(input.name);
    render();
  };
  render();
}
