import { arrow, asset, escape } from './dom';
import { galleryCard } from './exhibits';
import { getRecord } from './museum';
import { bookmark } from './lessons';

const routes = [
  ['turler','Halı türleri','Yöreleri, desenleri ve alt türleri karşılaştır.'],
  ['tarih','Halı tarihi','Altaylar’dan günümüze dokumanın izini sür.'],
  ['motifler','Motifler','İşaretli fotoğraflarda desenleri bul.'],
  ['atolye','Dokuma atölyesi','İpliği çözgülerin arasından geçir.'],
];

export function mountHome(root: HTMLElement) {
  const saved = bookmark();
  const record = getRecord('cma-164835')!;
  const photo = record.image!;
  const picks = ['cma-136909','cma-108857','cma-115383'].map(id=>getRecord(id)!);
  root.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <h1>Bir halı, binlerce <em>düğüm.</em></h1>
        <p>Dünya halılarını yakından incele. Motiflerin nasıl dokunduğunu adım adım gör.</p>
        <div class="hero-actions"><a class="button primary" href="#/atlas">Atlası keşfet ${arrow}</a>
          <a class="button text-button" href="#/dersler">Derslere göz at</a></div>
        ${saved ? `<a class="resume-reading" href="#/ders/${saved.lesson.id}">Devam et · ${saved.lesson.title} · ${saved.step}. adım ${arrow}</a>` : ''}
      </div>
      <figure class="hero-visual">
        <a href="#/eser/${record.id}?motif=gol" class="home-cover">
          <img src="${asset(photo.url)}" width="${photo.width}" height="${photo.height}" fetchpriority="high" alt="${escape(photo.alt)}">
          <span>${escape(record.title)} ${arrow}</span>
        </a>
      </figure>
    </section>
    <div class="shell home-content">
      <section class="home-search">
        <label for="home-term">Dünya koleksiyonunda ara</label>
        <form role="search"><input type="search" id="home-term" placeholder="Uşak, kilim, yün…" enterkeyhint="search">
          <button class="button primary">Ara</button></form>
        <a class="text-link" href="#/koleksiyon">Tüm kayıtlar ${arrow}</a>
      </section>
      <nav class="home-routes" aria-label="Keşif yolları">
        ${routes.map(([path,title,copy])=>`<a href="#/${path}"><h2>${title} ${arrow}</h2><p>${copy}</p></a>`).join('')}
      </nav>
      <section class="featured" aria-labelledby="featured-title">
        <div class="subheading"><h2 id="featured-title">Müze seçkisi</h2><a href="#/eserler" class="text-link">Tüm eserler ${arrow}</a></div>
        <div class="artifact-grid">${picks.map(item => galleryCard(item)).join('')}</div>
      </section>
    </div>`;
  root.querySelector('form')!.onsubmit = event => {
    event.preventDefault();
    const term = root.querySelector('input')!.value.trim();
    location.hash = '#/koleksiyon' + (term ? '?ara=' + encodeURIComponent(term) : '');
  };
}
