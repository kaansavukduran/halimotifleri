import { chronologyYear, compareByDate, overlapsPeriod } from './chronology';
import { periods, regions, sources } from './content';
import { escape, sourceLink } from './dom';
import map from './map.json';
import { catalog, getRecord, loadCatalog } from './museum';
import { imageTag } from './exhibits';
import { regionalFacts, regionalTypes } from './regional-types';
import { catalogFacets, classify } from './catalog-topics';

type Period = typeof periods[number];
const points = map.points as Record<string, number[]>;

export function periodDate(start: number, end: number) {
  const format = (year: number) => year < 0 ? `MÖ ${-year}` : String(year);
  return `${format(start)}–${format(end)}`;
}

function renderRegionalTypes(regionId: string, family: string | null, period?: Period) {
  const entries = (regionalTypes[regionId] ?? []).map(type => ({
    type, record: getRecord(type.artifact)!,
  })).sort((a, b) => compareByDate(a.record, b.record));
  const families = [...new Set(entries.map(({ type }) => type.family))].sort((a, b) => a.localeCompare(b, 'tr'));
  const selectedFamily = families.find(item => item === family);
  const visible = entries.filter(({ type, record }) => (!selectedFamily || type.family === selectedFamily) && (!period || overlapsPeriod(record, period)));
  const dated = visible.filter(entry => chronologyYear(entry.record) !== null);
  const undated = visible.filter(entry => chronologyYear(entry.record) === null);

  function list(items: typeof entries) {
    return `<ol class="regional-type-grid">${items.map(({ type, record }) => {
      const year = chronologyYear(record);
      const detail = record.marks?.find(mark => mark.view === 'detail');
      return `<li><article class="regional-type" data-year="${year ?? ''}">
        <a class="regional-photo" href="#/eser/${record.id}" aria-label="${escape(record.title)} eserini incele">
          ${imageTag(record.image!, false)}
        </a>
        <div class="regional-type-body">
          <p class="regional-type-date">${escape(record.details?.date || 'Tarihi bilinmiyor')}</p>
          <p class="muted regional-type-family">${escape(type.family)} · ${escape(type.subtype)}</p>
          <h4>${escape(type.name)}</h4>
          <dl class="facts">${regionalFacts(type).map(([label, value]) => `<div><dt>${label}</dt><dd>${escape(value ?? 'Kaynakta belirtilmemiş')}</dd></div>`).join('')}</dl>
          ${type.reading ? `<p><strong>Motif ve bağlam</strong> ${escape(type.reading)}</p>` : ''}
          <div class="regional-type-links">
            <a href="#/eser/${record.id}">İşaretli fotoğrafı incele</a>
            ${detail ? `<a href="#/eser/${record.id}?motif=${detail.motif}">İşaretli yakın planı aç</a>` : ''}
            ${sourceLink(record.source, 'Eserin kaynağı')}
          </div>
        </div>
      </article></li>`;
    }).join('')}</ol>`;
  }

  return `<section class="regional-types" aria-labelledby="regional-types-heading">
    <div class="subheading"><div><h2 id="regional-types-heading">Bölgenin halı türleri</h2>
    <p>${period ? `Seçili dönem · ${period.title}` : 'Fotoğraflı seçki, kayıtların başlangıç tarihine göre eskiden yeniye sıralanır.'}</p></div></div>
    <div class="regional-family-filter">
      <label for="regional-family">Halı grubu</label>
      <select id="regional-family"><option value="">Tüm gruplar</option>${families.map(item => `<option value="${escape(item)}" ${item === selectedFamily ? 'selected' : ''}>${escape(item)}</option>`).join('')}</select>
      <span class="muted" role="status">${visible.length} fotoğraflı örnek</span>
    </div>
    ${!visible.length ? '<p class="empty">Bu grup ve dönem için fotoğraflı örnek bulunamadı.</p>' : ''}
    ${dated.length ? `<section aria-label="Tarihlenen örnekler">${list(dated)}</section>` : ''}
    ${undated.length ? `<section class="regional-undated" aria-labelledby="regional-undated-heading"><h3 id="regional-undated-heading">Tarihi belirlenemeyen örnekler</h3>${list(undated)}</section>` : ''}
  </section>`;
}

function renderRegionComparison(region: typeof regions[number], period?: Period) {
  const entries = regionalTypes[region.id].map(type => ({ type, record: getRecord(type.artifact)! }))
    .filter(({ record }) => !period || overlapsPeriod(record, period))
    .sort((a, b) => compareByDate(a.record, b.record));
  const classifications = entries.map(({ record }) => classify(record));
  const values = (key: 'malzeme' | 'teknik') => catalogFacets.find(facet => facet.key === key)!.groups.flatMap(group =>
    group.options.filter(([id]) => classifications.some(entry => entry[key].includes(id))).map(([, label]) => label));
  const material = values('malzeme');
  const knownTechniques = values('teknik').filter(label => label !== 'Tüm düğümlü dokumalar');
  const techniques = knownTechniques.length ? knownTechniques : values('teknik').map(() => 'Düğümlü dokuma');
  const dated = entries.map(({ record }) => chronologyYear(record)).filter(year => year !== null);
  return `<div><h3>${region.title}</h3><p>${region.description}</p>
    <dl class="facts">
      <div><dt>Fotoğraflı örnek</dt><dd>${entries.length}</dd></div>
      <div><dt>Kayıtların başlangıç yılları</dt><dd>${dated.length ? periodDate(dated[0], dated[dated.length - 1]) : 'Tarihlenmiş örnek yok'}</dd></div>
      <div><dt>Malzeme</dt><dd>${escape(material.join(', ') || 'Bu seçkide sınıflandırılmamış')}</dd></div>
      <div><dt>Dokuma tekniği</dt><dd>${escape(techniques.join(', ') || 'Bu seçkide sınıflandırılmamış')}</dd></div>
    </dl>
    ${entries.length ? `<h4>Örnek eserler</h4><ul>${entries.slice(0, 3).map(({ record }) => `<li><a href="#/eser/${record.id}">${escape(record.title)}</a></li>`).join('')}</ul>` : ''}
    ${sourceLink(sources[region.source].url, 'Bölgenin kaynağı')}
  </div>`;
}

function photoCount(regionId: string) {
  const photos = catalog().filter(record => record.region === regionId && record.image).length;
  return photos ? `Koleksiyonda ${photos} fotoğraflı eser.` : 'Bu bölge için koleksiyona henüz fotoğraf eklenmedi.';
}

export function renderAtlas(query: URLSearchParams) {
  const selected = regions.find(region => region.id === query.get('bolge')) ?? regions[0];
  const period = periods.find(item => item.id === query.get('donem'));
  const atlasLink = (regionId: string, periodId?: string) => {
    const next = new URLSearchParams(query);
    next.set('bolge', regionId);
    if (periodId) next.set('donem', periodId);
    else next.delete('donem');
    if (!regionalTypes[regionId]?.some(type => type.family === next.get('aile'))) next.delete('aile');
    if (next.get('karsilastir') === regionId) next.delete('karsilastir');
    return escape('#/atlas?' + next.toString());
  };
  const material = catalog().filter(record => record.region === selected.id);
  const family = query.get('aile');
  const matching = regionalTypes[selected.id].filter(type => (!family || family === type.family)
    && (!period || overlapsPeriod(getRecord(type.artifact)!,period)));

  return `
  <div class="section-heading browse-heading"><h1>Dünya Halı Atlası</h1></div>
  <nav class="browse-links text-link" aria-label="Atlas rehberleri">
    <a href="#/turler">Halı türlerini keşfet</a><a href="#/tarih">Çağlar boyunca halı</a>
  </nav>
  <div class="atlas-select">
    <label>Bölge<select id="atlas-region">${regions.map(region=>`<option value="${atlasLink(region.id,period?.id)}" ${region===selected?'selected':''}>${region.title}</option>`).join('')}</select></label>
    <label>Dönem<select id="atlas-period"><option value="${atlasLink(selected.id)}">Tüm dönemler</option>${periods.map(item=>`<option value="${atlasLink(selected.id,item.id)}" ${item===period?'selected':''}>${item.title}</option>`).join('')}</select></label>
  </div>
  ${period ? `<div class="period-note"><p><strong>${periodDate(period.start, period.end)}</strong> · ${period.text}</p>
    ${matching.length ? `<button type="button" class="button secondary" id="see-period">${matching.length} örneği incele</button>`
      : `<p>Bu seçimde örnek yok. <a href="${atlasLink(selected.id)}">Tüm dönemlere dön</a></p>`}</div>` : ''}
  <div class="atlas-board">
    <div class="map-frame">
      <svg viewBox="0 65 800 365" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Dünya haritası. Aynı bölgeler aşağıdaki listeden seçilebilir.">
        <defs><pattern id="graticule" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#d7c2aa" stroke-width="1"/></pattern></defs>
        <rect x="0" y="65" width="800" height="365" fill="url(#graticule)"/>
        <path d="${map.outline}" fill="#dfc9aa" stroke="#b7a18a" stroke-width=".75"/>
        ${regions.map(region => {
          const [x, y] = points[region.id];
          return `<a href="${atlasLink(region.id, period?.id)}" aria-label="${region.title}" tabindex="-1" class="map-marker ${selected.id === region.id ? 'active' : ''}"><circle cx="${x}" cy="${y}" r="13"/><circle cx="${x}" cy="${y}" r="5"/></a>`;
        }).join('')}
      </svg>
    </div>
    <div class="atlas-detail">
      <h2>${selected.title}</h2><p>${selected.description}</p>
      <p class="muted" data-atlas-count="${selected.id}">${photoCount(selected.id)}</p>
      <p class="text-link">${sourceLink(sources[selected.source].url, 'Bölgenin kaynağı')}</p>
      ${material.length ? `<a class="button secondary" href="#/eserler?bolge=${selected.id}">Bölgenin ${material.length} eserini gör</a>` : ''}
      <p class="text-link"><a href="#/koleksiyon?bolge=${encodeURIComponent(selected.title)}">Dünya koleksiyonunda ${selected.title}</a></p>
      <p class="text-link"><a href="#/motifler?bolge=${selected.id}">Bölgenin motiflerini incele</a></p>
    </div>
  </div>
  <nav aria-label="Bölge seçimi" class="atlas-links">${regions.map(region => `<a class="chip" ${selected.id === region.id ? 'aria-current="true"' : ''} href="${atlasLink(region.id, period?.id)}">${region.title}</a>`).join('')}</nav>
  <form id="region-comparison" class="comparison-form"><label for="compare-region">İkinci bölge</label><select id="compare-region" name="karsilastir"><option value="">Bölge seç</option>${regions.filter(region => region.id !== selected.id).map(region => `<option value="${region.id}" ${query.get('karsilastir') === region.id ? 'selected' : ''}>${region.title}</option>`).join('')}</select><button class="button secondary">Karşılaştır</button></form>
  ${(() => {
    const second = regions.find(region => region.id === query.get('karsilastir') && region.id !== selected.id);
    return second ? `<section aria-labelledby="compare-regions-title">
      <h2 id="compare-regions-title">Bölge karşılaştırması</h2>
      <p>${period ? period.title : 'Tüm dönemler'} · Atlasın fotoğraflı seçkisi</p>
      <div class="compare-regions">${renderRegionComparison(selected, period)}${renderRegionComparison(second, period)}</div>
    </section>` : '';
  })()}
  ${renderRegionalTypes(selected.id, query.get('aile'), period)}
  <section class="history">
    <div class="subheading"><h2>Zaman çizelgesi</h2></div>
    <nav aria-label="Tarih dönemleri" class="timeline">${periods.map(item => `<a ${period?.id === item.id ? 'aria-current="true"' : ''} href="${atlasLink(selected.id, item.id)}"><span>${escape(periodDate(item.start, item.end))}</span>${item.title}</a>`).join('')}</nav>
    <p class="text-link"><a href="${atlasLink(selected.id)}" ${!period ? 'aria-current="true"' : ''}>Tüm dönemler</a></p>
    ${period ? `<div class="history-detail"><div><h3>${period.title}</h3><p>${period.text}</p><p class="text-link">${sourceLink(sources[period.source].url, 'Tarihsel kaynak')}</p></div><a class="button secondary" href="#/eserler?bolge=${selected.id}&amp;donem=${period.id}">Bu dönemin eserleri</a></div>` : ''}
  </section>`;
}

export function bindAtlas(root: HTMLElement, query: URLSearchParams) {
  const count = root.querySelector<HTMLElement>('[data-atlas-count]')!;
  void loadCatalog().then(() => {
    if (count.isConnected) count.textContent = photoCount(count.dataset.atlasCount!);
  });
  root.querySelector('#see-period')?.addEventListener('click', () => {
    root.querySelector<HTMLElement>('#regional-family')?.focus({preventScroll:true});
    root.querySelector('.regional-types')?.scrollIntoView({block:'start'});
  });
  root.querySelectorAll<HTMLSelectElement>('.atlas-select select').forEach(control => {
    control.onchange = () => { location.hash = control.value; };
  });
  root.querySelector<HTMLSelectElement>('#regional-family')?.addEventListener('change', event => {
    const value = (event.currentTarget as HTMLSelectElement).value;
    if (value) query.set('aile', value);
    else query.delete('aile');
    history.replaceState(null, '', '#/atlas' + (query.size ? '?' + query : ''));
    root.innerHTML = renderAtlas(query);
    bindAtlas(root, query);
    root.querySelector<HTMLElement>('#regional-family')!.focus({ preventScroll: true });
  });
  root.querySelector<HTMLFormElement>('#region-comparison')?.addEventListener('submit', event => {
    event.preventDefault();
    const value = new FormData(event.target as HTMLFormElement).get('karsilastir');
    if (typeof value === 'string' && value) query.set('karsilastir', value);
    else query.delete('karsilastir');
    location.hash = '#/atlas?' + query.toString();
  });
}
