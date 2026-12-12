import { mountLibrary } from './library';
import { renderHistory } from './history';
import { mountTypes } from './types-index';
import { mountArchive } from './archive';
import { version as appVersion } from '../package.json';
import '@fontsource-variable/bricolage-grotesque/wght.css';
import '@fontsource-variable/instrument-sans/wght.css';
import './style.css';
import './interaction.css';
import {bindListTools, watchNavigation, startNavigation, finishNavigation} from './navigation';
import { bindAtlas, renderAtlas } from './atlas';
import { lessons, motifs, sources } from './content';
import { arrow, asset, sourceLink } from './dom';
import { bindArtifact, bindCompare, bindGallery, bindMotif, bindMotifList, renderArtifact, renderCompare, renderGallery, renderMotif, renderMotifs } from './exhibits';
import { bindLesson, renderLesson, renderLessons } from './lessons';
import { mountHome } from './home';
import { getRecord } from './museum';

const main = document.querySelector<HTMLElement>('#content')!;
document.querySelector<HTMLElement>('#site-version')!.textContent = `v${appVersion}`;
const nav = [...document.querySelectorAll<HTMLAnchorElement>('.header-inner nav a, .library-link')];
let dispose: (() => void) | undefined;
let routeVersion = 0;

function notFound() {
  return '<div class="section-heading"><div><h1>Bu sayfa bulunamadı</h1><p>Bağlantıyı yeniden kontrol et veya ana sayfaya dön.</p><a class="button primary" href="#/">Ana sayfa</a></div></div>';
}

function render() {
  const version = ++routeVersion;
  const navigation = startNavigation();
  let ready: Promise<unknown> | undefined;
  dispose?.();
  dispose = undefined;
  const [rawPath, rawQuery] = (location.hash.slice(1) || '/').split('?');
  const [, section, id] = rawPath.split('/');
  const query = new URLSearchParams(rawQuery);
  const home = !section;
  main.className = home ? 'home-main' : 'shell page';
  const root = document.createElement('div');
  root.className = home ? 'home' : 'route';
  main.replaceChildren(root);
  const shortcut = document.querySelector('.archive-shortcut')!;
  if (section==='koleksiyon') shortcut.setAttribute('aria-current','page');
  else shortcut.removeAttribute('aria-current');
  const parentSection = ({ tarih: 'atlas', turler: 'atlas', eser: 'eserler', karsilastir: 'eserler', motif: 'motifler', ders: 'dersler' } as Record<string, string>)[section] ?? section;
  for (const link of nav) {
    if (link.hash === '#/' + parentSection) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  switch (section) {
    case '':
    case undefined: {
      mountHome(root);
      break;
    }
    case 'listem':
      ready = mountLibrary(root,id==='gecmis');
      break;
    case 'koleksiyon':
      root.innerHTML = '<p role="status">Müze kayıtları yükleniyor…</p>';
      ready = mountArchive(root, id, query);
      break;
    case 'tarih': root.innerHTML = renderHistory(); break;
    case 'turler': mountTypes(root, query); break;
    case 'atlas':
      root.innerHTML = renderAtlas(query);
      bindAtlas(root, query);
      break;
    case 'eserler':
      root.innerHTML = renderGallery(query);
      bindGallery(root);
      break;
    case 'eser': {
      const record = getRecord(id);
      root.innerHTML = record ? renderArtifact(record, query.get('liste')) : notFound();
      if (record) dispose = bindArtifact(root, id, query.get('motif'));
      break;
    }
    case 'karsilastir':
      root.innerHTML = renderCompare(query);
      bindCompare(root, query);
      break;
    case 'motifler':
      root.innerHTML = renderMotifs(query);
      bindMotifList(root, query);
      break;
    case 'motif': {
      const motif = motifs.find(value => value.id === id);
      root.innerHTML = motif ? renderMotif(motif, query) : notFound();
      if (motif) bindMotif(root, id);
      break;
    }
    case 'dersler':
      root.innerHTML = renderLessons();
      break;
    case 'ders': {
      const lesson = lessons.find(value => value.id === id);
      root.innerHTML = lesson ? renderLesson(lesson) : notFound();
      if (lesson) bindLesson(root, lesson);
      break;
    }
    case 'atolye':
      root.innerHTML = '<div class="section-heading"><div><h1>Dokuma Atölyesi</h1><p role="status">Tezgâh hazırlanıyor…</p></div></div>';
      void import('./workshop').then(({ mountWorkshop }) => {
        if (version !== routeVersion) return;
        const artifact = getRecord(query.get('eser') ?? '');
        const lesson = lessons.find(item => item.id === query.get('ders'));
        const entry = query.get('kayit') || '';
        const archive = /^[a-z]+-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry) ? `koleksiyon:${entry}` : undefined;
        const exercise = artifact ? `eser:${artifact.id}` : lesson ? `ders:${lesson.id}` : archive;
        dispose = mountWorkshop(root, query.get('teknik') ?? undefined, exercise);
      }).catch(() => {
        if (version === routeVersion) root.innerHTML = '<h1>Dokuma Atölyesi</h1><p>Tezgâh yüklenemedi. Sayfayı yenileyip tekrar dene.</p>';
      });
      break;
    case 'kaynaklar':
      root.innerHTML = `<div class="section-heading"><div><h1>Kaynaklar ve görsel hakları</h1><p>Eser kaydı, görsel lisansı ve öğretim çiziminin dayanağı.</p></div></div>
      <div class="reference-copy"><h2>Koleksiyon</h2><p>Eser adları, envanter numaraları ve tarihler müze katalogları ve kaynakları belirtilen Wikimedia Commons kayıtlarına dayanır. Türkçe adlar uygulama için çevrilmiştir. Bir bilgi yüklenemezse özgün kurum kaydına bağlantı sunulur.</p>
      <p>Fotoğrafların kamu malı durumu veya açık lisansı, atıf bilgileriyle birlikte eser sayfasında gösterilir. Yakınlaştırma ve 3B gösterim, aynı ön yüz fotoğrafını kullanır. Kapakta Cleveland Museum of Art koleksiyonundaki Saryk Türkmen ana halısı yer alır (CC0). Motif çizimleri ve dokuma modelleri eğitim için hazırlanmıştır.</p>
      <p>Atlas, müze kayıtları ve açık fotoğraf arşivlerinde belgelenen bir seçkidir. Kronoloji kayıtların başlangıç tarihini veya kaynağın verdiği yaklaşık yılı kullanır. Dokuma tarihi bilinmediğinde fotoğraf yılı, dokumanın üretim tarihi yerine kullanılmaz.</p>
      <p>Sol üstteki amblem Vegan Türkiye’nin vektör logosundan uyarlanmıştır. ${sourceLink('https://veganturkiye.com/brand/vegan-turkiye-logo-dark.svg', 'Özgün logo')}</p>
      <h2>Dünya koleksiyonu</h2>
      <p>Arşivdeki başlık ve numaralar The Met, Art Institute of Chicago, Minneapolis Institute of Art, Smithsonian Open Access ve Finna kayıtlarından alınmıştır. Fransız müzelerinin verileri ${sourceLink('https://pop.culture.gouv.fr/', 'Ministère de la Culture · POP / Joconde')} koleksiyonundan gelir (Licence Ouverte 2.0, 11 Aralık 2026). Kayıtların kendi bağlantıları ayrıntı sayfalarında yer alır.</p>
      <p>Gruplar özgün başlık ve nesne türünden türetilmiştir. Yer bilgisinde üretim ve kullanım yerleri veya dokuma geleneği bulunabilir. Ryijy dokumaları arşivde geniş yer tutar. Kayıtların dağılımı dünya üretim oranlarını göstermez. Finna kayıt numaraları, dizindeki özgün tanımlayıcılardır.</p>
      <h2>Yazı tipleri</h2><p>SIL Open Font License 1.1 · <a href="${asset('licenses/bricolage-grotesque.txt')}">Bricolage Grotesque</a> ve <a href="${asset('licenses/instrument-sans.txt')}">Instrument Sans</a></p>
      <h2>Kaynakça</h2><ul class="source-list">${Object.values(sources).map(source => `<li>${sourceLink(source.url, source.title)}</li>`).join('')}</ul></div>`;
      break;
    default:
      root.innerHTML = notFound();
  }
  const heading = root.querySelector('h1')?.textContent;
  document.title = home ? 'Halı Motifleri — Dünya Halı Atlası' : `${heading || 'Halı Motifleri'} · Halı Motifleri`;
  window.scrollTo(0, 0);
  const finish = () => {
    if (!root.isConnected) return;
    bindListTools(root);
    finishNavigation(root, navigation);
  };
  if (ready) void ready.then(finish);
  else finish();
}

document.querySelector('.skip')?.addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
watchNavigation(main);
window.addEventListener('hashchange', () => { main.focus({ preventScroll: true }); render(); });
render();
