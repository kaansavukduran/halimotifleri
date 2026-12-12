import { pairLink, pairStudies } from './pair-studies';
import { searchText } from './rug-search';
import { studyById } from './archive-studies';
import { bindSave, saveControl } from './saved';
import { bindViewer } from './viewer';
import { version } from '../package.json';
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
const illustratedStudy = 'Açıklamalı fotoğraflar';
const number = (n: number) => n.toLocaleString('tr');
const photo = (r: Entry) => asset('archive/' + r.id + '.webp');
const name = (r: Entry) => escape(studyById.get(r.id)?.name ?? (r.id.startsWith('fin-') || r.inv.length > 25 ? r.kind : r.kind + ' · ' + r.inv));
const origin = (r: Entry) => escape([r.place, r.date].filter(Boolean).join(' · '));
const unique = (values: string[]) => [...new Set(values)].sort((a,b) => a.localeCompare(b,'tr'));
const pageURL = (q: URLSearchParams) => '#/koleksiyon' + (q.size ? '?' + escape(q.toString()) : '');

const groups = {
  hali: 'Halı ve yaygılar',
  ryijy: 'Ryijy dokumaları',
  parca: 'Parçalar',
  ortu: 'Örtüler ve diğer dokumalar',
};

function group(r: Entry): keyof typeof groups {
  if (r.kind.includes('parçası')) return 'parca';
  if (/ryijy/i.test(r.kind)) return 'ryijy';
  if (/örtü|Eyer|duvar/.test(r.kind)) return 'ortu';
  return 'hali';
}

function groupNavigation(rows: Entry[], reset: URLSearchParams, selected: string | null) {
  return `<nav class="archive-groups" aria-label="Kayıt grupları">${Object.entries({'': 'Tüm kayıtlar', ...groups}).map(([key, label]) => {
    const part = key ? rows.filter(r => group(r)===key) : rows;
    const target = new URLSearchParams(reset);
    if (key) target.set('grup',key);
    else target.delete('grup');
    return `<a data-group="${key}" href="${pageURL(target)}" ${(selected || '') === key ? 'aria-current="page"' : ''}>
      ${label}<small>${number(part.length)} kayıt · ${number(part.filter(r=>r.image).length)} fotoğraf</small></a>`;
  }).join('')}</nav>`;
}

function reading(r: Entry) {
  const features = threadInfo(r);
  const examples = [
    ['İspanyol düğümü','spanish','Hav ipliği tek bir çözgünün çevresini sarar. Bir sonraki sırada düğümlerin yeri kaydırılabilir.'],
    ['Asimetrik düğüm','asymmetric','Hav ipliği bir çözgüyü bütünüyle sarar. Diğer çözgünün altından geçer ve iki uç farklı aralıklardan çıkar.'],
    ['Simetrik düğüm','symmetric','İplik iki çözgüyü sarar. İki serbest uç çözgülerin arasından birlikte ön yüze çıkar.'],
    ['Düz dokuma','flat','Renkli atkı, çözgülerin bir altından bir üstünden geçer. Renk alanının kenarında geri dönen atkı desenin sınırını oluşturabilir.'],
  ];
  const example = examples.find(([label])=>features.includes(label) || (label==='Düz dokuma' && r.kind==='Kilim'));
  let title = 'Kaydı okurken';
  let note = 'Özgün başlık, müzenin nesneyi nasıl adlandırdığını gösterir. Üretim tekniğini anlamak için malzeme bilgisini ve varsa arka yüz görüntüsünü birlikte inceleyebilirsin.';
  let link = '<a href="#/ders/uretim">Üretim yöntemlerini tanı</a>';
  if (example) {
    title = example[0];
    note = example[2];
    link = `<a href="#/atolye?teknik=${example[1]}&amp;kayit=${r.id}">İplik yolunu tezgâhta izle</a>`;
  } else if (features.includes('Sumak')) {
    title = 'Sumakta ipliğin yolu';
    note = 'Desen ipliği bir grup çözgüyü sarar, geriye dönüp sonraki gruba ilerler. Bu örtüşen adımlar eğimli bir yüzey oluşturur. Müze kayıtlarında aynı teknik için soumak yazımıyla da karşılaşabilirsin.';
    link = '<a href="#/turler?ara=sumak">Sumak örneklerini incele</a>';
  } else if (group(r)==='ryijy') {
    title = 'Ryijy ve uzun hav';
    note = 'Ryijy, Kuzey Avrupa’da örtü ve duvar dokuması olarak da kullanılan havlı bir dokumadır. Yüzeydeki iplik uçları ışığı yönlerine göre farklı yansıtır. Aynı renk bir yönde koyu, diğer yönde açık görünebilir.';
    link = '<a href="#/eser/commons-187844428">Kızak örtüsündeki havı incele</a>';
  } else if (group(r)==='parca') {
    title = 'Parçadan bütüne';
    note = 'İnce bir şeridin yanında tekrarlanan desen, kenar kuşağından kalmış olabilir. Parçanın bugünkü ölçüleri ilk dokumanın boyutlarını göstermez.';
    link = '<a href="#/ders/kusak">Kuşakları bir bütün üzerinde izle</a>';
  } else if (hasAlternatives(r)) {
    title = 'Malzeme kaydını okurken';
    note = 'Müze, malzeme ya da yapım tekniği için bir olasılık belirtmiş. Filtrelerde kayıtta geçen terimler birlikte yer alır. Bunların hepsinin aynı eserde kullanıldığı kesinleşmiş olmayabilir.';
  } else if (features.includes('Yün')) {
    title = 'Yünün dokumadaki görevi';
    note = 'Yün, dikey çözgülerde, yatay atkılarda veya yüzeydeki havda kullanılabilir. Katalogda yalnızca yün yazıyorsa hangi ipliğin yünden yapıldığını kesin olarak bilemeyiz.';
    link = '<a href="#/ders/lif">Liften ipliğe geçişi izle</a>';
  }
  const study = studyById.get(r.id);
  const pair = pairStudies.find(p=>p.ids.some(id=>'met-'+id===r.id));
  const context = study ? `<section class="reading"><h2>${escape(study.subtype)}</h2><p>${escape(study.reading)}</p>
    <p class="text-link"><a href="#/turler?bolge=${encodeURIComponent(study.area)}">${escape(study.area)} örneklerini incele</a></p>
    ${pair ? `<a class="text-link" href="${pairLink(pair)}">Yan yana oku · ${escape(pair.title)}</a>` : ''}</section>` : '';
  return `${context}<section class="reading"><h2>${title}</h2><p>${note}</p><p class="text-link">${link}</p></section>`;
}

const labels = [
  [/\bso?umak\b/, 'Sumak'],
  [/\basymmetrically knotted|\basymmetrical knot/, 'Asimetrik düğüm'],
  [/\bsymmetrically knotted|\bsymmetrical knot|\bghiordes\)? knot/, 'Simetrik düğüm'],
  [/spanish\) knotted|spanish knot/, 'İspanyol düğümü'],
  [/tapestry wo(?:ven|ve)|tapestry weave|flat[- ]woven/, 'Düz dokuma'],
  [/\bwool\b|yün|\blaine\b/, 'Yün'], [/\bsilk\b|ipek|\bsoie\b/, 'İpek'], [/\bcotton\b|pamuk|\bcoton\b/, 'Pamuk'],
  [/\blinen\b|keten/, 'Keten'], [/\bhemp\b|kenevir/, 'Kenevir'], [/\bmetal\b/, 'Metal iplik'],
] as const;

const featureCache = new WeakMap<Entry,string[]>();
function threadInfo(r: Entry): string[] {
  let features = featureCache.get(r);
  if (!features) {
    const text = (r.medium || '').toLowerCase();
    features = labels.filter(([rule]) => rule.test(text)).map(([,label]) => label);
    featureCache.set(r,features);
  }
  return features;
}

function compareLink(r: Entry, query: URLSearchParams) {
  const first = query.get('ilk');
  if (first === r.id) return '<span class="muted">İlk seçim</span>';
  const q = new URLSearchParams(query);
  q.set(first ? 'ikinci' : 'ilk', r.id);
  if (!first) {
    q.delete('sayfa');
    q.delete('ara');
  }
  return `<a class="text-link" href="${pageURL(q)}">${first ? 'Yan yana incele' : 'Karşılaştırmaya ekle'}</a>`;
}

function comparison(a: Entry, b: Entry, query: URLSearchParams) {
  const back = new URLSearchParams(query);
  back.delete('ikinci');
  const clear = new URLSearchParams(back);
  clear.delete('ilk');
  const guide = pairStudies.find(p=>'met-'+p.ids[0]===a.id && 'met-'+p.ids[1]===b.id);
  const both = threadInfo(a).filter(item => threadInfo(b).includes(item));
  const fields = [
    ['Tür', a.kind, b.kind], ['Yer veya gelenek', a.place, b.place],
    ['Tarih', a.date, b.date], [hasAlternatives(a) || hasAlternatives(b) ? 'Terimler ve olasılıklar' : 'Lif ve teknik', threadInfo(a).join(', '), threadInfo(b).join(', ')],
    ['Müze tanımı', a.medium, b.medium], ['Ölçüler', a.size, b.size],
    ['Kurum', a.museum, b.museum], ['Numara', a.inv, b.inv],
  ];
  return `<a href="${pageURL(back)}" class="back-link">← İkinci eseri değiştir</a>
    <div class="section-heading"><div><h1>İki dokuma</h1>
      <p>${both.length ? 'İki kayıtta da geçen özellikler · ' + escape(both.join(', ')) : 'Ölçüleri ve yapım tekniklerini müzelerin verdiği bilgilerle incele.'}</p></div>
      <a href="${pageURL(clear)}" class="button secondary">Seçimleri kaldır</a></div>
    ${guide ? `<section class="pair-guide">
      <h2>${escape(guide.title)}</h2><p>${escape(guide.text)}</p>
      <a class="text-link" href="#/turler">Halı türlerine dön</a></section>` : ''}
    <div class="pair-photos">${[a,b].map(r => `<div><h2><a href="#/koleksiyon/${r.id}${query?.size ? '?' + escape(query.toString()) : ''}">${guide ? name(r) : escape(r.original)}</a></h2>${illustration(r)}
      <p class="text-link">${sourceLink(r.url,'Kurum kaydını aç')}</p></div>`).join('')}</div>
    <table class="pair-facts"><caption>Fotoğraflar aynı ölçekte gösterilmiyor. Boş alanlarda kaynak bilgi vermemiştir.</caption>
      <thead><tr><th scope="col">Özellik</th><th scope="col">${name(a)}</th><th scope="col">${name(b)}</th></tr></thead>
      <tbody>${fields.map(([label,x,y])=>`<tr><th scope="row">${label}</th><td>${escape(x || '—')}</td><td>${escape(y || '—')}</td></tr>`).join('')}</tbody></table>`;
}

function hasAlternatives(r: Entry) {
  return /\b(or|possibly|probably|perhaps)\b|\?/i.test(r.medium || '');
}

function facts(r: Entry) {
  const fields = [
    ['Kurum', r.museum], ['Kayıt numarası', r.inv], ['Özgün başlık', r.original],
    [hasAlternatives(r) ? 'Kayıtta geçen terimler (olasılıklar dâhil)' : 'Lif ve teknik', threadInfo(r).join(', ')], ['Yer veya gelenek', r.place], ['Tarih', r.date], ['Malzeme ve yapım', r.medium], ['Ölçüler', r.size],
  ];
  return `<dl class="facts">${fields.filter(([,value]) => value).map(([label, value]) =>
    `<div><dt>${label}</dt><dd>${escape(value!)}</dd></div>`).join('')}</dl>
    <p class="text-link">${sourceLink(r.url, 'Kurum kaydını aç')}</p>`;
}

function illustration(r: Entry) {
  if (!r.image) return '<p class="muted">Bu kaydın fotoğrafı arşive alınmadı. Görsel için kurum kaydına bakabilirsin.</p>';
  const license = r.license === 'CC0' ? 'publicdomain/zero/1.0/' : r.license === 'PDM' ? 'publicdomain/mark/1.0/' : 'licenses/by/4.0/';
  return `<figure><button type="button" class="open-photo" aria-haspopup="dialog" aria-label="${escape(r.original)} fotoğrafını büyüt"><img src="${photo(r)}" alt="${escape(r.original)} · ${escape(r.inv)}"><span>Büyüt</span></button>
    <figcaption class="photo-credit">${escape(r.credit!)} · ${sourceLink('https://creativecommons.org/' + license, r.license!)} · WebP’ye dönüştürüldü</figcaption></figure>`;
}

export function archiveCard(r: Entry, query?: URLSearchParams) {
  return `<article class="artifact-card" data-start="${r.start ?? ''}" data-end="${r.end ?? ''}"><a href="#/koleksiyon/${r.id}${query?.size ? '?' + escape(query.toString()) : ''}">
    <div class="artifact-preview">${r.image ? `<img loading="lazy" decoding="async" src="${photo(r)}" alt="${escape(r.original)}">` : '<span class="muted">Kurum kaydı</span>'}</div>
    <div class="artifact-card-text"><small>${escape(r.museum)}${studyById.has(r.id) ? ' · Türkçe okuma' : ''}</small><h2>${name(r)}</h2>
    <p>${escape(r.original)}</p><small>${origin(r)}</small></div></a>
    ${query ? `<div class="pair-action">${compareLink(r,query)}</div>` : ''}</article>`;
}

const searchCache = new WeakMap<Entry,string>();
function makeIndex(subset: Entry[]) {
  // Interleave regions within each photo tier, keeping the same order on shared pages.
  const rank = new Map<string, number>();
  return subset.map(r => {
    const key = [r.area, r.image].join('/');
    const position = rank.get(key) ?? 0;
    rank.set(key, position + 1);
    const features = threadInfo(r);
    let words = searchCache.get(r);
    if (!words) {
      const study = studyById.get(r.id);
      const original = normalizeSearch([study?.name,study?.family,study?.tradition,study?.subtype,study?.reading,r.id,r.original,r.museum,r.kind,r.inv,r.place,r.medium,r.area,r.date,...features].join(' '));
      const aliases = searchText(original);
      words = aliases === original ? original : aliases + ' ' + original;
      searchCache.set(r,words);
    }
    return {r, features, words, position};
  }).sort((a,b) => Number(!!b.r.image)-Number(!!a.r.image) || a.position-b.position);
}

// The archive is immutable for the life of the page. Each of its five
// sections shares the same entries but has its own interleaved page order.
const sections = new WeakMap<Entry[], Map<string, ReturnType<typeof makeIndex>>>();
function sectionIndex(rows: Entry[], key: string) {
  let byGroup = sections.get(rows);
  if (!byGroup) {
    byGroup = new Map();
    sections.set(rows,byGroup);
  }
  let index = byGroup.get(key);
  if (!index) {
    index = makeIndex(key ? rows.filter(r=>group(r)===key) : rows);
    byGroup.set(key,index);
  }
  return index;
}

function browse(root: HTMLElement, rows: Entry[], query: URLSearchParams) {
  if (!Object.hasOwn(groups,query.get('grup') || '')) query.delete('grup');
  const first = rows.find(r => r.id === query.get('ilk'));
  const other = rows.find(r => r.id === query.get('ikinci'));
  if (first && other && first !== other) {
    root.innerHTML = comparison(first, other, query);
    return;
  }
  query.delete('ikinci');
  if (!first) query.delete('ilk');
  const reset = new URLSearchParams();
  if (first) reset.set('ilk', first.id);
  const index = sectionIndex(rows, query.get('grup') || '');
  const subset = index.map(item=>item.r);
  if (query.has('grup')) reset.set('grup',query.get('grup')!);
  const advanced = first || ['kurum','tur','ozellik','bas','son','sira'].some(k => query.has(k));
  const select = (key: string, label: string, options: string[]) =>
    `<label>${label}<select name="${key}"><option value="">Tümü</option>${(query.get(key) && !options.includes(query.get(key)!) ? [query.get(key)!,...options] : options).map(o =>
      `<option ${query.get(key) === o ? 'selected' : ''}>${escape(o)}</option>`).join('')}</select></label>`;
  root.innerHTML = `<div class="archive-links text-link"><a href="#/eserler">← Eser seçkisi</a><a href="#/tarih">Çağlar boyunca halı</a></div>
    <div class="section-heading archive-title"><h1>Dünya koleksiyonu</h1></div>
    ${first ? `<p class="pair-picked">İlk seçim · ${name(first)} · ${escape(first.museum)}. İkinci eseri listeden seç. <a class="unselect" href="#/koleksiyon">Seçimi kaldır</a></p>` : ''}
    ${groupNavigation(rows, reset, query.get('grup'))}
    <form class="gallery-filters archive-form">
      <div class="archive-term"><label>Arşivde ara<input type="search" name="ara" enterkeyhint="search" placeholder="Uşak, Polonaise, yün…" value="${escape(query.get('ara') ?? '')}"></label><button type="submit" class="button primary">Ara</button></div>
      ${select('bolge','Bölge',unique(subset.map(r=>r.area || 'Belirtilmemiş')))}
      ${select('gorsel','Görsel',['Fotoğraflı', illustratedStudy, 'Sadece kayıt'])}
      <details class="archive-more" ${advanced ? 'open' : ''}><summary>Tür, kurum, teknik ve tarih</summary>
      <div class="gallery-filters">
      ${select('tur','Eser türü',unique(subset.map(r=>r.kind)))}
      ${select('kurum','Kurum',unique(subset.map(r=>r.museum)))}
      ${select('ozellik','Lif veya teknik',unique(subset.flatMap(threadInfo)))}
      <label>Başlangıç yılı<input type="number" min="-1000" max="2100" name="bas" placeholder="1500" value="${escape(query.get('bas') || '')}"></label>
      <label>Bitiş yılı<input type="number" min="-1000" max="2100" name="son" placeholder="1750" value="${escape(query.get('son') || '')}"></label>
      <label>Sıralama<select name="sira"><option value="">Fotoğraflılar önce</option><option value="Eski" ${query.get('sira')==='Eski'?'selected':''}>Eskiden yeniye</option><option value="Yeni" ${query.get('sira')==='Yeni'?'selected':''}>Yeniden eskiye</option></select></label>
      </div>
    <details class="archive-note"><summary>Tarih aralıkları ve yaklaşık yıllar</summary>
      <p>Seçilen yıllarla kesişen tüm tarih aralıkları görünür. Sıralama başlangıç yılına göredir. Sayısal tarihi olmayan kayıtlar sıralamada sona gelir ve yıl filtresi seçildiğinde gizlenir. Finna dizinindeki yıl bir dönemin başlangıcını da gösterebilir.</p></details>
      </details>
      <a class="text-link archive-clear" href="${pageURL(reset)}">Filtreleri temizle</a>
    </form>
    <div class="active-filters" aria-label="Uygulanan filtreler" role="group"></div>
    <p role="status"></p><div class="artifact-grid archive-grid"></div><nav class="archive-pages" aria-label="Arşiv sayfaları"></nav>`;
  const form = root.querySelector('form')!;
  function update() {
    const unselect = root.querySelector<HTMLAnchorElement>('.unselect');
    if (unselect) {
      const single = new URLSearchParams(query);
      single.delete('ilk');
      unselect.href = '#/koleksiyon?' + single;
    }
    root.querySelector<HTMLElement>('.archive-clear')!.hidden = !Array.from(new FormData(form).values()).some(Boolean);
    for (const link of root.querySelectorAll<HTMLAnchorElement>('.archive-groups a')) {
      const target = new URLSearchParams(query);
      target.delete('sayfa');
      const key = link.dataset.group;
      if (key) target.set('grup',key);
      else target.delete('grup');
      link.hash = '/koleksiyon' + (target.size ? '?' + target : '');
    }
    const chips = root.querySelector<HTMLElement>('.active-filters')!;
    chips.innerHTML = Array.from(new FormData(form)).flatMap(([key,value])=>{
      if (!value) return [];
      const field = form.elements.namedItem(key) as HTMLInputElement | HTMLSelectElement;
      const title = field.labels![0].firstChild!.textContent;
      const label = field instanceof HTMLSelectElement ? field.selectedOptions[0].textContent : value;
      const text = escape(title + ' · ' + label);
      return [`<button type="button" data-clear="${key}">${text}<span class="remove-hint"> filtresini kaldır</span> <span aria-hidden="true">×</span></button>`];
    }).join('');
    const terms = searchText(normalizeSearch(query.get('ara') || '')).trim().split(/\s+/);
    const matches = (key: string, value: string) => !query.get(key) || query.get(key) === value;
    const from = query.get('bas') ? Number(query.get('bas')) : -Infinity;
    const to = query.get('son') ? Number(query.get('son')) : Infinity;
    const feature = query.get('ozellik');
    const filtered = index.filter(({r, words, features}) => terms.every(t => words.includes(t))
      && matches('bolge',r.area || 'Belirtilmemiş') && matches('tur',r.kind) && matches('kurum',r.museum)
      && (!feature || features.includes(feature))
      && (from === -Infinity && to === Infinity || (from <= to && r.start != null && r.start <= to && (r.end ?? r.start) >= from))
      && (query.get('gorsel')===illustratedStudy ? studyById.has(r.id)
        : matches('gorsel',r.image ? 'Fotoğraflı' : 'Sadece kayıt')));
    if (query.get('sira')) {
      const order = query.get('sira') === 'Eski' ? 1 : -1;
      filtered.sort(({r:a},{r:b}) => a.start == null || b.start == null
        ? Number(a.start == null) - Number(b.start == null) : (a.start-b.start)*order);
    }
    const pages = Math.ceil(filtered.length / limit);
    const page = Math.max(1, Math.min(pages, Math.trunc(Number(query.get('sayfa'))) || 1));
    const start = (page-1)*limit;
    const slice = filtered.slice(start, start+limit);
    root.querySelector('[role=status]')!.textContent = from > to ? 'Başlangıç yılı bitiş yılından sonra olamaz.' : slice.length ? `${number(filtered.length)} sonuç · ${number(filtered.filter(item=>item.r.image).length)} fotoğraf · ${start+1}–${start+slice.length} gösteriliyor` : 'Bu seçimde kayıt yok. Bir filtreyi kaldırabilirsin.';
    root.querySelector('.archive-grid')!.innerHTML = slice.map(({r})=>archiveCard(r,query)).join('');
    const jumps = [...new Set([1,page-1,page,page+1,pages])].filter(n=>n>=1 && n<=pages);
    root.querySelector('.archive-pages')!.innerHTML = pages<=1 ? '' : jumps.map(n=>{
      const q = new URLSearchParams(query);
      q.set('sayfa', String(n));
      return `<a class="chip" aria-label="Sayfa ${n}" ${n===page?'aria-current="page"':''} href="${pageURL(q)}">${n}</a>`;
    }).join('');
  }
  root.querySelector<HTMLElement>('.active-filters')!.onclick = e => {
    const key = (e.target as Element).closest('button')?.dataset.clear;
    if (!key) return;
    const field = form.elements.namedItem(key) as HTMLInputElement | HTMLSelectElement;
    field.value = '';
    field.dispatchEvent(new Event('input',{bubbles:true}));
    (root.querySelector<HTMLElement>('.active-filters button') || form.querySelector('input')!).focus();
  };
  form.onsubmit = e => {
    e.preventDefault();
    const bar = root.querySelector<HTMLElement>('.result-tools')!;
    bar.tabIndex = -1;
    bar.focus({preventScroll:true});
    bar.scrollIntoView();
  };
  let currentHash = location.hash;
  form.oninput = () => {
    // A pending hash change may still have the preceding group's form on screen.
    if (location.hash !== currentHash) return;
    query.delete('sayfa');
    new FormData(form).forEach((v,k) => v ? query.set(k,String(v)) : query.delete(k));
    history.replaceState(null,'','#/koleksiyon' + (query.size ? '?' + query : ''));
    currentHash = location.hash;
    update();
  };
  update();
}

let pending: Promise<Entry[]> | undefined;
export function loadArchive() {
  pending ??= fetch(asset('archive.json') + '?v=' + version).then(res => {
    if (!res.ok) throw new Error('Archive unavailable');
    return res.json() as Promise<Entry[]>;
  }).catch(error=>{ pending = undefined; throw error; });
  return pending;
}

export async function mountArchive(root: HTMLElement, id: string, query: URLSearchParams) {
  try {
    const rows = await loadArchive();
    if (!root.isConnected) return;
    const record = rows.find(r=>r.id===id);
    if (!id) browse(root,rows,query);
    else root.innerHTML = `<a class="back-link" href="${pageURL(query)}">← ${query.has('ikinci') ? 'Karşılaştırmaya dön' : 'Dünya koleksiyonu'}</a>` +
      (record ? `<div class="section-heading archive-heading"><h1>${name(record)}</h1>${saveControl}</div>
        <div class="archive-details">${illustration(record)}<div>${facts(record)}${query.has('ikinci') ? '' : compareLink(record,query)}${reading(record)}</div></div>` : '<h1>Kayıt bulunamadı</h1>');
    if (id && record) bindSave(root,'koleksiyon/' + record.id);
    root.querySelectorAll<HTMLButtonElement>('.open-photo').forEach(opener =>
      bindViewer(opener,opener.querySelector('img')!,opener.nextElementSibling!));
    document.title = root.querySelector('h1')!.textContent + ' · Halı Motifleri';
  } catch {
    if (!root.isConnected) return;
    root.innerHTML = '<h1>Arşiv yüklenemedi</h1><p>Bağlantı kurulamadı. Seçimlerin korunuyor.</p><button class="button primary retry">Yeniden dene</button> <a href="#/eserler">Eser seçkisi</a>';
    root.querySelector<HTMLButtonElement>('.retry')!.onclick = () => location.reload();
  }
}
