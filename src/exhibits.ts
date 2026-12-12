import { bindSave, saveControl } from './saved';
import { bindViewer } from './viewer';
import { chronologyYear, compareByDate, overlapsPeriod } from './chronology';
import { regionalFacts, typeByArtifact } from './regional-types';
import { contextNotes } from './context-notes';
import { catalogFacets, classify } from './catalog-topics';
import { motifs, periods, regions, sources, type Motif, type Photo } from './content';
import { arrow, asset, escape, sourceLink } from './dom';
import { catalog, getRecord, chicagoTotal, loadCatalog, museumName, museumPhoto, type RecordView } from './museum';
import { techniques, type Technique } from './model';

export function normalizeSearch(text: string) {
  return text.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('ı', 'i');
}

export function motifIcon(motif: Motif) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${motif.drawing}" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>`;
}

export function imageTag(photo: Photo, hires: boolean, loading: 'lazy' | 'eager' = 'lazy') {
  const url = museumPhoto(photo, hires);
  return `<img src="${escape(url)}" width="${photo.width}" height="${photo.height}" alt="${escape(photo.alt)}" loading="${loading}" decoding="async">`;
}

export function detailCaption(record: RecordView) {
  const region = regions.find(region => region.id === record.region)?.title;
  return [record.details?.date || null, region].filter(Boolean).join(' · ') || museumName(record);
}

export function galleryCard(record: RecordView, motif?: string, from?: URLSearchParams) {
  const query = new URLSearchParams();
  if (motif && record.marks?.some(item => item.motif === motif)) query.set('motif', motif);
  if (from?.size) query.set('liste', from.toString());
  const marker = query.size ? '?' + escape(query.toString()) : '';
  return `<article class="artifact-card" data-year="${chronologyYear(record) ?? ''}">
    <a href="#/eser/${record.id}${marker}">
      <div class="artifact-preview">
        ${record.image ? imageTag(record.image, false) : `<div class="archive-slip"><span>${escape(museumName(record).toLocaleUpperCase('en'))}</span><b>${escape(record.accession)}</b><small>Koleksiyon kaydı</small></div>`}
      </div>
      <div class="artifact-card-text"><small>${escape(detailCaption(record))}</small><h2>${escape(record.title)} ${arrow}</h2></div>
    </a>
  </article>`;
}

export function renderGallery(query: URLSearchParams) {
  const region = query.get('bolge') ?? '';
  const period = query.get('donem') ?? '';
  return `
  <div class="section-heading browse-heading"><div><h1>Eserler</h1><p>Seçkideki halıları ve kilimleri yakından incele.</p></div></div>
  <div class="browse-links text-link"><a href="#/koleksiyon">Dünya koleksiyonunda ara ${arrow}</a><a href="#/karsilastir">İki eseri karşılaştır ${arrow}</a></div>
  <form id="gallery-filters" class="gallery-filters">
    <label for="gallery-search">Eser ara<input type="search" id="gallery-search" name="ara" placeholder="Eser, motif veya envanter no." value="${escape(query.get('ara') ?? '')}"></label>
    <label for="gallery-region">Bölge<select id="gallery-region" name="bolge"><option value="">Tüm bölgeler</option>${regions.map(value => `<option value="${value.id}" ${value.id === region ? 'selected' : ''}>${value.title}</option>`).join('')}</select></label>
    <label for="gallery-period">Dönem<select id="gallery-period" name="donem"><option value="">Tüm dönemler</option>${periods.map(value => `<option value="${value.id}" ${value.id === period ? 'selected' : ''}>${value.title}</option>`).join('')}</select></label>
    <details class="more-facets" ${catalogFacets.some(f=>query.has(f.key)) ? 'open' : ''}><summary>Malzeme, teknik ve kullanım</summary>
    <div class="gallery-filters">${catalogFacets.map(facet => `<label for="gallery-${facet.key}">${facet.title}<select id="gallery-${facet.key}" name="${facet.key}"><option value="">Tümü</option>${facet.groups.map(group => `<optgroup label="${group.title}">${group.options.map(([id, label]) => `<option value="${id}" ${id === query.get(facet.key) ? 'selected' : ''}>${label}</option>`).join('')}</optgroup>`).join('')}</select></label>`).join('')}</div></details>
    <a href="#/eserler" class="text-link clear-selection">Filtreleri temizle</a>
  </form>
  <p id="catalog-state" class="muted" role="status"></p>
  <div id="gallery-results" class="artifact-grid"></div>`;
}

export function bindGallery(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>('#gallery-filters')!;
  const results = root.querySelector<HTMLElement>('#gallery-results')!;
  const status = root.querySelector<HTMLElement>('#catalog-state')!;
  let sourceStatus = '';

  function update(syncURL = false) {
    const filters = new URLSearchParams();
    new FormData(form).forEach((value, key) => { if (typeof value === 'string' && value.trim()) filters.set(key, value.trim()); });
    const search = normalizeSearch(filters.get('ara') ?? '');
    const region = filters.get('bolge');
    const period = periods.find(item => item.id === filters.get('donem'));
    const list = catalog().sort(region ? compareByDate : (a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image))).filter(record => {
      if (region && record.region !== region) return false;
      if (period && !overlapsPeriod(record, period)) return false;
      const classification = classify(record);
      if (catalogFacets.some(({ key }) => {
        const choice = filters.get(key);
        return choice && !classification[key].includes(choice);
      })) return false;
      if (!search) return true;
      const terms = motifs.filter(item => record.motifs.includes(item.id)).map(item => item.title).join(' ');
      const tokens = normalizeSearch([record.title, record.sourceTitle, record.accession, terms].join(' ')).split(/[^a-z0-9.]+/);
      return search.split(/\s+/).every(word => tokens.some(token => token.startsWith(word)));
    });
    status.textContent = `${list.length} eser${sourceStatus}`;
    form.querySelector<HTMLElement>('.clear-selection')!.hidden = !filters.size;
    results.innerHTML = list.length ? list.map(record => galleryCard(record, undefined, filters)).join('') : `<p class="empty">Bu seçkide eşleşen eser yok. <a href="#/koleksiyon?ara=${encodeURIComponent(filters.get('ara') || '')}">Dünya koleksiyonunda ara</a></p>`;
    bindImageErrors(results);
    if (syncURL) history.replaceState(null, '', '#/eserler' + (filters.size ? '?' + filters : ''));
  }

  form.addEventListener('submit', event => { event.preventDefault(); update(true); });
  form.addEventListener('input', () => update(true));
  update();
  void loadCatalog().then(loaded => {
    if (!root.isConnected) return;
    sourceStatus = loaded === chicagoTotal ? ''
      : loaded ? ` · Chicago: ${loaded}/${chicagoTotal} kaydın ek bilgisi yüklenebildi.`
      : ' · Chicago kataloğunun ek bilgileri şu anda yüklenemiyor.';
    update();
  });
}

function artifactFacts(record: RecordView) {
  const type = typeByArtifact.get(record.id);
  const items = [
    ['Kurum', museumName(record)],
    ['Envanter', record.accession],
    ['Tarihleme', record.details?.date],
    record.details?.place
      ? [record.details.placeLabel ?? 'Üretim yeri', record.details.place]
      : ['Bölge', regions.find(region => region.id === record.region)?.title],
    ...(type ? [['Alt tür', type.name], ...regionalFacts(type)] : [['Malzeme ve teknik', record.details?.medium]]),
    ['Ölçüler', record.details?.dimensions],
  ];
  const classification = classify(record);
  const links = catalogFacets.flatMap(facet => facet.groups.flatMap(group => group.options
    .filter(([id]) => classification[facet.key].includes(id) && id !== 'dugumlu')
    .map(([id, label]) => `<a class="chip" href="#/eserler?${facet.key}=${id}">${label}</a>`)));
  return `<dl class="facts">${items.map(([name, value]) => `<div><dt>${name}</dt><dd>${value ? escape(value) : 'Kaynakta belirtilmemiş veya henüz yüklenmemiş'}</dd></div>`).join('')}</dl>${links.length ? `<nav aria-label="Eser kategorileri" class="atlas-links">${links.join('')}</nav>` : ''}`;
}

function bindImageErrors(root: HTMLElement) {
  root.querySelectorAll<HTMLImageElement>('img').forEach(image => {
    const fail = () => {
      const message = document.createElement('p');
      message.className = 'image-unavailable';
      message.textContent = 'Kurum görseli yüklenemedi.';
      image.replaceWith(message);
    };
    if (image.complete && !image.naturalWidth) fail();
    else image.addEventListener('error', fail, { once: true });
  });
}

function renderContext(notes: typeof contextNotes) {
  if (!notes.length) return '';
  return `<section class="catalog-context"><h2>Kültürel bağlam</h2><div class="context-grid">${notes.map(note => {
    const record = getRecord(note.artifact)!;
    const region = regions.find(item => item.id === record.region);
    return `<article><p class="kicker">${region?.title ?? museumName(record)}</p><h3>${note.heading}</h3><p>${note.text}</p><p class="text-link">${sourceLink(note.source ?? record.source, note.source ? 'Yorumun kaynağı' : 'Müze yorumu')}</p></article>`;
  }).join('')}</div></section>`;
}

function artifactExercise(record: RecordView) {
  const supported: Record<string, Technique> = { simetrik: 'symmetric', asimetrik: 'asymmetric', duz: 'flat', ispanyol: 'spanish', jufti: 'jufti' };
  const matches = classify(record).teknik.flatMap(id => supported[id] ? [supported[id]] : []);
  const link = (technique: Technique) => `#/atolye?teknik=${technique}&amp;eser=${record.id}`;
  if (matches.length === 1) {
    return `<a class="button primary" href="${link(matches[0])}">Atölyede doku ${arrow}</a>
      <p class="muted">${techniques[matches[0]]} için basitleştirilmiş alıştırma.</p>`;
  }
  return `<p>Bu eser için tek bir atölye tekniği belirlenemedi. Bir alıştırma seç:</p>
    <div class="atlas-links">${(Object.keys(techniques) as Technique[]).map(id => `<a class="chip" href="${link(id)}">${techniques[id]}</a>`).join('')}</div>`;
}

export function renderArtifact(record: RecordView, listQuery?: string | null) {
  const back = new URLSearchParams(listQuery ?? '').toString();
  const linked = motifs.filter(motif => record.motifs.includes(motif.id));
  return `
  <a class="back-link" href="#/eserler${back ? '?' + escape(back) : ''}">← Eserler</a>
  <div class="section-heading"><div><p class="kicker">${escape(museumName(record).toLocaleUpperCase('en'))} · ${escape(record.accession)}</p><h1>${escape(record.title)}</h1><p>${escape(record.sourceTitle)}</p></div>${saveControl}</div>
  <div class="artifact-detail">
    <section id="object-media" class="object-media" aria-label="Eser görseli"></section>
    <aside class="artifact-notes">
      <h2>Eser kaydı</h2>
      <div id="object-facts">${artifactFacts(record)}</div>
      ${typeByArtifact.has(record.id) && record.region ? `<p class="text-link"><a href="#/atlas?bolge=${record.region}">Bölgedeki tür ve alt türleri incele</a></p>` : ''}
      <p class="text-link">${sourceLink(record.source, record.id.startsWith('commons-') ? 'Kaynak kaydını aç' : 'Müze koleksiyonunda aç')}</p>
      <a class="button secondary" href="#/karsilastir?sol=${record.id}">Karşılaştır ${arrow}</a>
      ${linked.length ? `<h3>Deseni oku</h3><div class="atlas-links">${linked.map(motif => `<a href="#/motif/${motif.id}" class="chip">${motif.title}</a>`).join('')}</div>` : ''}
      <hr>
      <div id="object-exercise">${artifactExercise(record)}</div>
    </aside>
  </div>
  ${renderContext(contextNotes.filter(note => note.artifact === record.id))}`;
}

export function bindArtifact(root: HTMLElement, id: string, motif?: string | null) {
  bindSave(root,'eser/' + id);
  const media = root.querySelector<HTMLElement>('#object-media')!;
  const facts = root.querySelector<HTMLElement>('#object-facts')!;
  let stopScene: (() => void) | undefined;
  let viewToken = 0;
  let zoom = 1;
  let record = getRecord(id)!;
  const initialMark = record.marks?.findIndex(mark => mark.motif === motif) ?? -1;
  let selected: number | undefined = initialMark >= 0 ? initialMark : undefined;
  let view: string = record.marks?.[initialMark]?.view ?? 'front';

  function paint() {
    const token = ++viewToken;
    stopScene?.();
    stopScene = undefined;
    const image = view === 'back' ? record.back : view === 'detail' ? record.detail : record.image;
    if (!image) {
      media.innerHTML = `<div class="empty-image"><div class="archive-slip"><span>${escape(museumName(record).toLocaleUpperCase('en'))}</span><b>${escape(record.accession)}</b><small>Koleksiyon kaydı</small></div><p>Yayımlanabilir kurum fotoğrafı şu anda görüntülenemiyor.</p><p>${sourceLink(record.source, 'Kurum kaydını aç')}</p></div>`;
      return;
    }
    const marks = record.marks ?? [];
    const visibleMarks = marks.map((mark, index) => ({ mark, index })).filter(({ mark }) => (mark.view ?? 'front') === view);
    const markOptions = visibleMarks.map(({ mark, index }) => `<button class="chip" data-mark="${index}" aria-pressed="${index === selected}">${escape(mark.label)}</button>`).join('');
    media.innerHTML = `
      <div class="studio-bar"><div class="segmented" role="group" aria-label="Eser görünümü">
        <button data-object-view="front" aria-pressed="${view === 'front'}">Ön yüz</button>
        ${record.detail ? `<button data-object-view="detail" aria-pressed="${view === 'detail'}">Yakın plan</button>` : ''}
        ${record.back ? `<button data-object-view="back" aria-pressed="${view === 'back'}">Arka yüz</button>` : ''}
        <button data-object-view="3d" aria-pressed="${view === '3d'}">3B gösterim</button>
      </div>${view === '3d' ? '<div class="segmented"><button data-angle="front">Karşıdan</button><button data-angle="angle">Açılı</button></div>' : `<label class="zoom-control">Yakınlaştır <input type="range" min="1" max="3" step=".25" value="${zoom}"></label><button class="button secondary expand-photo" type="button" aria-haspopup="dialog">Tam ekran</button>`}</div>
      ${view === '3d' ? '<div class="artifact-3d"></div><p class="muted">Ön yüz fotoğrafıyla oluşturulmuş gösterim.</p>' : `
      <div class="photo-scroll" tabindex="0" aria-label="Eser fotoğrafı. Yakınlaştırınca kaydırılabilir."><div class="photo-scale" style="--zoom:${zoom}">
        ${imageTag(image, true, 'eager')}
        ${visibleMarks.map(({ mark, index }) => `<button class="photo-mark" type="button" data-mark="${index}" aria-label="${index + 1}. ${escape(mark.label)}" aria-pressed="${index === selected}" style="left:${mark.x * 100}%;top:${mark.y * 100}%">${index + 1}</button>`).join('')}
      </div></div>`}
      ${markOptions ? `<div class="atlas-links" id="mark-options">${markOptions}</div><p id="mark-info" class="part-info" aria-live="polite"></p>` : ''}
      <p class="photo-credit">${escape(image.credit)} · ${sourceLink(image.licenseUrl ?? 'https://creativecommons.org/publicdomain/zero/1.0/', image.rights)}${image.source ? ' · ' + sourceLink(image.source, 'Özgün fotoğraf') : ''}${image.rights.startsWith('CC BY') ? ' · WebP’ye dönüştürüldü ve ölçeklendi' : ''}</p>`;
    const expand = media.querySelector<HTMLButtonElement>('.expand-photo');
    if (expand) bindViewer(expand,media.querySelector('.photo-scale img')!,media.querySelector('.photo-credit')!);
    bindImageErrors(media);
    media.querySelectorAll<HTMLButtonElement>('[data-object-view]').forEach(button => {
      button.addEventListener('click', () => {
        view = button.dataset.objectView!;
        zoom = 1;
        paint();
        media.querySelector<HTMLButtonElement>(`[data-object-view="${view}"]`)?.focus();
      });
    });
    media.querySelector<HTMLInputElement>('.zoom-control input')?.addEventListener('input', (event) => {
      const slider = event.target as HTMLInputElement;
      zoom = Number(slider.value);
      slider.setAttribute('aria-valuetext', `Yüzde ${Math.round(zoom * 100)}`);
      media.querySelector<HTMLElement>('.photo-scale')?.style.setProperty('--zoom', String(zoom));
    });
    function showMark() {
      const info = media.querySelector<HTMLElement>('#mark-info');
      const mark = visibleMarks.find(({ index }) => index === selected)?.mark;
      if (info && mark) info.innerHTML = `<strong>${escape(mark.label)}</strong> ${escape(mark.note)} ${sourceLink(mark.source, 'Kaynak')}`;
      else if (info) info.textContent = 'Fotoğrafta bir ayrıntı seç.';
      media.querySelectorAll('[data-mark]').forEach(button => button.setAttribute('aria-pressed', String(Number((button as HTMLElement).dataset.mark) === selected)));
    }
    media.querySelectorAll<HTMLButtonElement>('[data-mark]').forEach(button => button.addEventListener('click', () => { selected = Number(button.dataset.mark); showMark(); }));
    showMark();

    if (view === '3d') {
      const host = media.querySelector<HTMLElement>('.artifact-3d')!;
      void import('./three').then(({ makeArtifact }) => {
        if (token !== viewToken || !host.isConnected) return;
        const scene = makeArtifact(host, museumPhoto(image, true), image.width / image.height);
        stopScene = scene.destroy;
        media.querySelector('[data-angle="front"]')?.addEventListener('click', scene.front);
        media.querySelector('[data-angle="angle"]')?.addEventListener('click', scene.angle);
      }).catch(() => {
        if (token === viewToken && host.isConnected) host.textContent = '3B gösterim bu tarayıcıda açılamadı. Fotoğrafı ön yüz görünümünden inceleyebilirsin.';
      });
    }
  }
  paint();
  void loadCatalog().then(() => {
    if (!root.isConnected) return;
    const enriched = getRecord(id)!;
    if (record !== enriched) {
      record = enriched;
      facts.innerHTML = artifactFacts(record);
      root.querySelector<HTMLElement>('#object-exercise')!.innerHTML = artifactExercise(record);
      paint();
    }
  });
  return () => { viewToken++; stopScene?.(); };
}

export function renderCompare(query: URLSearchParams) {
  const list = [...catalog()].sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));
  const left = getRecord(query.get('sol') ?? '') ?? list[0];
  const right = getRecord(query.get('sag') ?? '') ?? list.find(record => record !== left)!;
  const side = (name: string, title: string, active: RecordView) => `<section class="compare-object">
    <label for="compare-${name}">${title}</label>
    <select id="compare-${name}" name="${name}">${list.map(record => `<option value="${record.id}" ${active.id === record.id ? 'selected' : ''}>${escape(record.title)} · ${escape(record.accession)}</option>`).join('')}</select>
    ${galleryCard(active)}${artifactFacts(active)}
  </section>`;
  return `<a class="back-link" href="#/eserler">← Eserler</a><div class="section-heading"><div><h1>Eserleri karşılaştır</h1><p>İki dokumanın biçimini, tarihlemesini ve tekniğini yan yana oku.</p></div></div>
    <form class="object-comparison" id="object-comparison">${side('sol', 'Sol eser', left)}${side('sag', 'Sağ eser', right)}</form>`;
}

export function bindCompare(root: HTMLElement, query: URLSearchParams) {
  const form = root.querySelector<HTMLFormElement>('#object-comparison')!;
  bindImageErrors(root);
  form.addEventListener('change', () => {
    new FormData(form).forEach((value, key) => query.set(key, String(value)));
    location.hash = '#/karsilastir?' + query.toString();
  });
  void loadCatalog().then(loaded => {
    if (!loaded || !root.isConnected) return;
    root.innerHTML = renderCompare(query);
    bindImageErrors(root);
    root.querySelector('#object-comparison')?.addEventListener('change', event => {
      new FormData(event.currentTarget as HTMLFormElement).forEach((value, key) => query.set(key, String(value)));
      location.hash = '#/karsilastir?' + query.toString();
    });
  });
}

function motifRegions(motif: Motif) {
  const matches = new Set(motif.regions);
  for (const record of catalog()) if (record.region && record.motifs.includes(motif.id)) matches.add(record.region);
  return regions.filter(region => matches.has(region.id));
}

export function renderMotifs(query: URLSearchParams) {
  const selected = regions.find(region => region.id === query.get('bolge'));
  return `<div class="section-heading browse-heading"><div><h1>Motif Atlası</h1><p>Bir motif seçerek dokuma üzerindeki yerini gör.</p></div></div>
  <nav class="atlas-links motif-regions" aria-label="Motif bölgeleri">
    <a class="chip" data-motif-region="" href="#/motifler" ${selected ? '' : 'aria-current="true"'}>Tüm bölgeler</a>
    ${regions.map(region => `<a class="chip" data-motif-region="${region.id}" href="#/motifler?bolge=${region.id}" ${selected?.id === region.id ? 'aria-current="true"' : ''}>${region.title}</a>`).join('')}
  </nav>
  <form class="motif-filters" id="motif-filters">
    <label for="motif-search">Motif ara<input id="motif-search" type="search" name="ara" value="${escape(query.get('ara') ?? '')}"></label>
    <label for="motif-marked"><input id="motif-marked" type="checkbox" name="isaretli" value="1" ${query.get('isaretli') === '1' ? 'checked' : ''}> Fotoğrafta işaretli olanlar</label>
    <a class="text-link clear-selection" href="#/motifler">Filtreleri temizle</a>
  </form>
  <p id="motif-state" class="muted" role="status"></p><div id="motif-results" class="motif-grid"></div>`;
}

function motifQuery(region?: string | null, term?: string, marked?: boolean) {
  const query = new URLSearchParams();
  if (region) query.set('bolge', region);
  if (term) query.set('ara', term);
  if (marked) query.set('isaretli', '1');
  return query.size ? '?' + query.toString() : '';
}

export function bindMotifList(root: HTMLElement, query: URLSearchParams) {
  const selected = regions.find(region => region.id === query.get('bolge'));
  const form = root.querySelector<HTMLFormElement>('#motif-filters')!;
  const input = root.querySelector<HTMLInputElement>('#motif-search')!;
  const marked = root.querySelector<HTMLInputElement>('#motif-marked')!;
  const status = root.querySelector<HTMLElement>('#motif-state')!;
  const results = root.querySelector<HTMLElement>('#motif-results')!;
  const regionLinks = root.querySelectorAll<HTMLAnchorElement>('[data-motif-region]');

  function update(syncURL = false) {
    const term = input.value.trim();
    const words = normalizeSearch(term).split(/\s+/).filter(Boolean);
    const positioned = new Set(catalog().filter(record => !selected || record.region === selected.id).flatMap(record => record.marks?.map(mark => mark.motif) ?? []));
    const visible = motifs.filter(motif => {
      if (selected && !motifRegions(motif).includes(selected)) return false;
      if (marked.checked && !positioned.has(motif.id)) return false;
      const terms = normalizeSearch([motif.title, motif.form, ...(motif.aliases ?? [])].join(' '));
      return words.every(word => terms.includes(word));
    });
    const suffix = motifQuery(selected?.id, term, marked.checked);
    form.querySelector<HTMLElement>('.clear-selection')!.hidden = !suffix;
    const summary = `${selected ? selected.title + ' · ' : ''}${visible.length} motif`;
    status.textContent = visible.length ? summary : summary + ' · Aramayı veya filtreleri değiştirerek tekrar dene.';
    results.innerHTML = visible.map(motif => `<a class="motif-card" href="#/motif/${motif.id}${escape(suffix)}"><div class="motif-sample">${motifIcon(motif)}</div><div><h2>${motif.title} ${arrow}</h2><p>${motif.form}</p></div></a>`).join('');
    for (const link of regionLinks) link.href = '#/motifler' + motifQuery(link.dataset.motifRegion, term, marked.checked);
    if (syncURL) history.replaceState(null, '', '#/motifler' + suffix);
  }

  form.addEventListener('submit', event => { event.preventDefault(); update(true); });
  form.addEventListener('input', () => update(true));
  update();
}

function motifExamples(id: string) {
  return catalog().filter(record => record.motifs.includes(id))
    .sort(compareByDate);
}

export function renderMotif(motif: Motif, query: URLSearchParams) {
  const records = motifExamples(motif.id);
  const source = sources[motif.source];
  const locations = motifRegions(motif);
  const validOrigin = locations.find(region => region.id === query.get('bolge'));
  const backQuery = motifQuery(validOrigin?.id, query.get('ara')?.trim(), query.get('isaretli') === '1');
  const drawing = motif.referenceDrawing;
  const related = motifs.filter(item => motif.related?.includes(item.id));
  return `<a class="back-link" href="#/motifler${escape(backQuery)}">← Motif Atlası</a>
    <div class="section-heading"><div><h1>${motif.title}</h1><p>${motif.form}</p>${motif.aliases?.length ? `<p class="muted">Diğer adları: ${motif.aliases.join(', ')}</p>` : ''}</div></div>
    ${locations.length ? `<nav class="atlas-links" aria-label="Motifin bölgeleri">${locations.map(region => `<a class="chip" href="#/motifler?bolge=${region.id}">${region.title}</a>`).join('')}</nav>` : ''}
    <section class="motif-feature"><div class="motif-sample">${motifIcon(motif)}<span>Öğretim çizimi</span></div><div><h2>Dokumada nasıl okunur?</h2><p>${motif.note}</p>
    ${motif.meaning ? `<h3>Kaynakta belgelenen yorum</h3><p>${motif.meaning}</p>` : ''}
    <p class="text-link">${sourceLink(source.url, source.title)}</p><a href="#/atolye" class="button primary">Deseni dene ${arrow}</a></div></section>
    ${drawing ? `<section class="motif-reference"><h2>Kaynak çizimi</h2><figure>${imageTag(drawing, false)}
      <figcaption class="photo-credit">${escape(drawing.credit)} · ${sourceLink(drawing.licenseUrl!, drawing.rights)} · ${sourceLink(drawing.source!, 'Özgün çizim')}</figcaption></figure></section>` : ''}
    ${related.length ? `<section class="motif-related"><h2>İlgili motifler</h2><nav class="atlas-links" aria-label="İlgili motifler">${related.map(item => {
      const returnRegion = validOrigin && motifRegions(item).some(region => region.id === validOrigin.id) ? '?bolge=' + validOrigin.id : '';
      return `<a class="chip" href="#/motif/${item.id}${returnRegion}">${item.title}</a>`;
    }).join('')}</nav></section>` : ''}
    ${renderContext(contextNotes.filter(note => note.motif === motif.id))}
    ${records.length ? `<div class="subheading"><h2>İlgili eserler</h2></div><div id="motif-records" class="artifact-grid">${records.map(record => galleryCard(record, motif.id)).join('')}</div>` : ''}`;
}

export function bindMotif(root: HTMLElement, id: string) {
  const reference = root.querySelector<HTMLElement>('.motif-reference');
  if (reference) bindImageErrors(reference);
  const target = root.querySelector<HTMLElement>('#motif-records');
  if (target) {
    bindImageErrors(target);
    void loadCatalog().then(() => {
      if (!target.isConnected) return;
      target.innerHTML = motifExamples(id).map(record => galleryCard(record, id)).join('');
      bindImageErrors(target);
    });
  }
}
