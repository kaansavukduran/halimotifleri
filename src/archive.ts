import { asset, escape, sourceLink } from './dom';
import { normalizeSearch } from './exhibits';

interface Entry {
  id: string;
  kind: string;
  museum: string;
  inv: string;
  original: string;
  area?: string;
  place?: string;
  date?: string;
  start?: number;
  end?: number;
  medium?: string;
  size?: string;
  url: string;
  image?: boolean;
  license?: string;
  credit?: string;
}

const limit = 24;
const number = (n: number) => n.toLocaleString('tr');
const photo = (r: Entry) => asset('archive/' + r.id + '.webp');
const name = (r: Entry) => escape(r.kind + ' · ' + r.inv);
const origin = (r: Entry) => escape([r.place, r.date].filter(Boolean).join(' · '));
const unique = (values: string[]) => [...new Set(values)].sort((a,b) => a.localeCompare(b,'tr'));
const pageURL = (q: URLSearchParams) => '#/koleksiyon' + (q.size ? '?' + escape(q.toString()) : '');

function facts(r: Entry) {
  const fields = [
    ['Kurum', r.museum], ['Kayıt numarası', r.inv], ['Özgün başlık', r.original],
    ['Yer veya gelenek', r.place], ['Tarih', r.date], ['Malzeme ve yapım', r.medium], ['Ölçüler', r.size],
  ];
  return `<dl class="facts">${fields.filter(([,value]) => value).map(([label, value]) =>
    `<div><dt>${label}</dt><dd>${escape(value!)}</dd></div>`).join('')}</dl>
    <p class="text-link">${sourceLink(r.url, 'Kurum kaydını aç')}</p>`;
}

function illustration(r: Entry) {
  if (!r.image) return '<p class="muted">Bu kaydın fotoğrafı arşive alınmadı. Görsel için kurum kaydına bakabilirsin.</p>';
  const license = r.license === 'CC0' ? 'publicdomain/zero/1.0/' : r.license === 'PDM' ? 'publicdomain/mark/1.0/' : 'licenses/by/4.0/';
  return `<figure><a href="${photo(r)}" target="_blank" rel="noopener"><img src="${photo(r)}" alt="${escape(r.original)} · ${escape(r.inv)}"></a>
    <figcaption class="photo-credit">${escape(r.credit!)} · ${sourceLink('https://creativecommons.org/' + license, r.license!)} · WebP’ye dönüştürüldü</figcaption></figure>`;
}

function card(r: Entry, query: URLSearchParams) {
  return `<article class="artifact-card"><a href="#/koleksiyon/${r.id}?${escape(query.toString())}">
    <div class="artifact-preview">${r.image ? `<img loading="lazy" decoding="async" src="${photo(r)}" alt="${escape(r.original)}">` : '<span class="muted">Kurum kaydı</span>'}</div>
    <div class="artifact-card-text"><small>${escape(r.museum)}</small><h2>${name(r)}</h2>
    <p>${escape(r.original)}</p><small>${origin(r)}</small></div></a></article>`;
}

function browse(root: HTMLElement, rows: Entry[], query: URLSearchParams) {
  const select = (key: string, label: string, options: string[]) =>
    `<label>${label}<select name="${key}"><option value="">Tümü</option>${options.map(o =>
      `<option ${query.get(key) === o ? 'selected' : ''}>${escape(o)}</option>`).join('')}</select></label>`;
  root.innerHTML = `<a class="back-link" href="#/eserler">← İşaretli seçki ve eserler</a>
    <div class="section-heading"><div><p class="kicker">MÜZE ARŞİVİ</p><h1>Dünya koleksiyonu</h1>
    <p>${number(rows.length)} kayıt · ${number(rows.filter(r=>r.image).length)} fotoğraf. Halılar, halı parçaları ve ilişkili dokumalar kendi türleriyle gösterilir.</p></div></div>
    <form class="gallery-filters">
      <label>Arşivde ara<input type="search" name="ara" placeholder="Uşak, Polonaise, yün…" value="${escape(query.get('ara') ?? '')}"></label>
      ${select('bolge','Bölge',unique(rows.map(r=>r.area || 'Belirtilmemiş')))}
      ${select('tur','Eser türü',unique(rows.map(r=>r.kind)))}
      ${select('kurum','Kurum',unique(rows.map(r=>r.museum)))}
      ${select('gorsel','Görsel',['Fotoğraflı', 'Sadece kayıt'])}
      <a class="button secondary" href="#/koleksiyon">Filtreleri temizle</a>
    </form>
    <p role="status"></p><div class="artifact-grid archive-grid"></div><nav class="archive-pages" aria-label="Arşiv sayfaları"></nav>`;
  const form = root.querySelector('form')!;
  const index = rows.map(r => ({r, words: normalizeSearch([r.original,r.museum,r.kind,r.inv,r.place,r.medium,r.area,r.date].join(' '))
    .replaceAll('ushak','ushak usak').replaceAll('wool','wool yun').replaceAll('silk','silk ipek').replaceAll('cotton','cotton pamuk')}));
  function update() {
    const terms = normalizeSearch(query.get('ara') || '').trim().split(/\s+/);
    const matches = (key: string, value: string) => !query.get(key) || query.get(key) === value;
    const filtered = index.filter(({r, words}) => terms.every(t => words.includes(t))
      && matches('bolge',r.area || 'Belirtilmemiş') && matches('tur',r.kind) && matches('kurum',r.museum)
      && matches('gorsel',r.image ? 'Fotoğraflı' : 'Sadece kayıt'));
    const pages = Math.ceil(filtered.length / limit);
    const page = Math.max(1, Math.min(pages, Math.trunc(Number(query.get('sayfa'))) || 1));
    const start = (page-1)*limit;
    const slice = filtered.slice(start, start+limit);
    root.querySelector('[role=status]')!.textContent = slice.length ? `${number(filtered.length)} sonuç · ${start+1}–${start+slice.length} gösteriliyor` : 'Bu seçimde kayıt yok. Bir filtreyi kaldırabilirsin.';
    root.querySelector('.archive-grid')!.innerHTML = slice.map(({r})=>card(r,query)).join('');
    const jumps = [...new Set([1,page-1,page,page+1,pages])].filter(n=>n>=1 && n<=pages);
    root.querySelector('.archive-pages')!.innerHTML = pages<=1 ? '' : jumps.map(n=>{
      const q = new URLSearchParams(query);
      q.set('sayfa', String(n));
      return `<a class="chip" aria-label="Sayfa ${n}" ${n===page?'aria-current="page"':''} href="${pageURL(q)}">${n}</a>`;
    }).join('');
  }
  form.onsubmit = e => e.preventDefault();
  form.oninput = () => {
    query.delete('sayfa');
    new FormData(form).forEach((v,k) => v ? query.set(k,String(v)) : query.delete(k));
    history.replaceState(null,'','#/koleksiyon?' + query.toString());
    update();
  };
  update();
}

let pending: Promise<Entry[]> | undefined;
export async function mountArchive(root: HTMLElement, id: string, query: URLSearchParams) {
  pending ??= fetch(asset('archive.json')).then(res => {
    if (!res.ok) throw new Error('Archive unavailable');
    return res.json();
  });
  try {
    const rows = await pending!;
    if (!root.isConnected) return;
    const record = rows.find(r=>r.id===id);
    if (!id) browse(root,rows,query);
    else root.innerHTML = `<a class="back-link" href="${pageURL(query)}">← Dünya koleksiyonu</a>` +
      (record ? `<div class="section-heading"><h1>${name(record)}</h1></div>
        <div class="archive-details">${illustration(record)}<div>${facts(record)}</div></div>` : '<h1>Kayıt bulunamadı</h1>');
    document.title = root.querySelector('h1')!.textContent + ' · Halı Motifleri';
  } catch {
    pending = undefined;
    root.innerHTML = '<h1>Arşiv yüklenemedi</h1><p>Bağlantını kontrol edip sayfayı yenileyebilirsin.</p><a href="#/eserler">Eser seçkisi</a>';
  }
}
