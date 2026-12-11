import { lessons, sources, type Photo } from './content';
import { arrow, escape, readStorage, sourceLink, writeStorage } from './dom';
import { imageTag } from './exhibits';

type Lesson = typeof lessons[number];

const lessonPhotos: Partial<Record<Lesson['id'], { title: string; text: string; image: Photo }>> = {
  lif: {
    title: 'Ravangla’da yün eğirme',
    text: 'Hindistan’ın Sikkim eyaletindeki Tibet halısı atölyesinde, lif demetinden çekilen yün ipliği eğirme düzeneğine doğru uzanıyor.',
    image: {
      url: 'media/lessons/ravangla-yun.webp', width: 815, height: 615,
      alt: 'Ravangla’daki bir halı atölyesinde, bir elinde yün liflerini tutarak iplik eğiren dokumacı',
      source: 'https://commons.wikimedia.org/wiki/File:Tibetan_Carpet_Factory_of_Ravangla,_Sikkim.jpg',
      credit: 'Sukanto Debnath / Wikimedia Commons', rights: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    },
  },
  dugum: {
    title: 'Agra’da dikey tezgâhta düğüm',
    text: 'Hindistan’ın Agra kentindeki fotoğrafta beyaz çözgüler yukarı doğru gerilmiş. Yeni düğümler dokumacının ellerinin altındaki renkli sıraya ekleniyor.',
    image: {
      url: 'media/lessons/agra-dugum.webp', width: 1000, height: 666,
      alt: 'Dikey tezgâhın önünde oturarak gergin beyaz çözgülerin alt ucuna düğüm atan halı dokumacısı',
      source: 'https://commons.wikimedia.org/wiki/File:Carpet_maker-1.jpg',
      credit: 'David Castor / Wikimedia Commons', rights: 'Kamu malı', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    },
  },
};

export function renderLessons() {
  const stored = readStorage<unknown>('halimotifleri.dersler', []);
  const completed = Array.isArray(stored) ? stored : [];
  return `<div class="section-heading"><div><p class="kicker">LİFTEN BİTMİŞ HALIYA</p><h1>Üretim Dersleri</h1><p>Malzemeyi, tezgâhı ve dokuma yöntemlerini altı kısa derste öğren.</p></div></div>
    <div class="lessons-list">${lessons.map(lesson => `<a href="#/ders/${lesson.id}"><div><h2>${lesson.title}${completed.includes(lesson.id) ? ' <small>Tamamlandı</small>' : ''}</h2><p>${lesson.intro}</p></div>${arrow}</a>`).join('')}</div>`;
}

export function renderLesson(lesson: Lesson) {
  const source = sources[lesson.source];
  const photo = lessonPhotos[lesson.id];
  return `<a class="back-link" href="#/dersler">← Üretim Dersleri</a>
    <div class="section-heading"><div><h1>${lesson.title}</h1><p>${lesson.intro}</p></div></div>
    <div class="lesson-layout">
      <section class="studio lesson-visual"><div id="lesson-diagram"></div><div class="lesson-control"><label for="lesson-step">Ders adımı</label><input id="lesson-step" type="range" min="1" max="${lesson.steps.length}" step="1" value="1"></div></section>
      <section class="lesson-copy"><h2 id="lesson-title"></h2><p id="lesson-copy"></p>
        <div class="work-actions"><button class="button secondary" id="lesson-prev">Önceki</button><button class="button primary" id="lesson-next">Sonraki</button></div>
        <p class="text-link">${sourceLink(source.url, source.title)}</p>
        ${'technique' in lesson ? `<div class="work-actions">
          <a class="button primary" href="#/atolye?teknik=${lesson.technique}&amp;ders=${lesson.id}">${lesson.id === 'dugum' ? 'Simetrik düğümü uygula' : 'Tezgâhta uygula'} ${arrow}</a>
          ${lesson.id === 'dugum' ? `<a class="button secondary" href="#/atolye?teknik=asymmetric&amp;ders=${lesson.id}">Asimetrik düğümü uygula ${arrow}</a>` : ''}
        </div>` : ''}
      </section>
    </div>
    ${photo ? `<section class="lesson-field-photo" aria-labelledby="lesson-photo-title">
      <div><h2 id="lesson-photo-title">${photo.title}</h2><p>${photo.text}</p></div>
      <figure>${imageTag(photo.image, false)}<figcaption class="photo-credit">${escape(photo.image.credit)} · ${sourceLink(photo.image.licenseUrl!, photo.image.rights)} · ${sourceLink(photo.image.source!, 'Özgün fotoğraf')} · WebP’ye dönüştürüldü</figcaption></figure>
    </section>` : ''}
    <form class="lesson-question" id="lesson-question"><fieldset><legend>${lesson.question}</legend>
      ${lesson.options.map((option, index) => `<label><input type="radio" name="cevap" value="${index}" required>${option}</label>`).join('')}
      </fieldset><button class="button secondary">Kontrol et</button><p role="status" id="lesson-status"></p>
    </form>`;
}

export function bindLesson(root: HTMLElement, lesson: Lesson) {
  const prev = root.querySelector<HTMLButtonElement>('#lesson-prev')!;
  const next = root.querySelector<HTMLButtonElement>('#lesson-next')!;
  const slider = root.querySelector<HTMLInputElement>('#lesson-step')!;

  function draw(index: number) {
    const [title, details] = lesson.steps[index];
    root.querySelector<HTMLElement>('#lesson-title')!.textContent = title;
    root.querySelector<HTMLElement>('#lesson-copy')!.textContent = details;
    root.querySelector<HTMLElement>('#lesson-diagram')!.innerHTML = diagram(lesson.id, index, title);
    slider.value = String(index + 1);
    slider.setAttribute('aria-valuetext', `${index + 1}. adım: ${title}`);
    prev.disabled = index === 0;
    next.disabled = index === lesson.steps.length - 1;
  }

  prev.addEventListener('click', () => draw(Number(slider.value) - 2));
  next.addEventListener('click', () => draw(Number(slider.value)));
  slider.addEventListener('input', () => draw(Number(slider.value) - 1));
  root.querySelector<HTMLFormElement>('#lesson-question')!.addEventListener('submit', event => {
    event.preventDefault();
    const value = new FormData(event.target as HTMLFormElement).get('cevap');
    const status = root.querySelector<HTMLElement>('#lesson-status')!;
    if (Number(value) !== lesson.correct) {
      status.textContent = 'Tekrar dene. Ders adımlarında bu işlemin görselini inceleyebilirsin.';
      return;
    }
    const saved = readStorage<unknown>('halimotifleri.dersler', []);
    const done = Array.isArray(saved) ? saved.filter(item => typeof item === 'string') : [];
    const persisted = writeStorage('halimotifleri.dersler', [...new Set([...done, lesson.id])]);
    status.textContent = persisted ? 'Doğru. Ders tamamlandı.' : 'Doğru. Bu tarayıcıda ilerleme kaydedilemedi.';
  });
  draw(0);
}

function diagram(id: Lesson['id'], index: number, title: string) {
  const fibers = Array.from({ length: 25 }, (_, n) => {
    const y = 74 + n * 6;
    const start = index === 0 ? 110 + (n % 5) * 12 : 100;
    const end = index === 0 ? 450 + (n % 7) * 10 : 490;
    return `<path d="M${start} ${y} Q220 ${y + 18 - n % 7 * 5} 300 ${index ? 146 + n * .6 : y} T${end} ${index ? 146 + n * .55 : y - 12}" stroke="${index === 2 ? (n % 3 ? '#a94436' : '#bd6545') : (n % 3 ? '#b18655' : '#ddba88')}" stroke-width="2.3" fill="none"/>`;
  }).join('');
  const grid = Array.from({ length: 14 }, (_, n) => `<path d="M${138 + n * 24} 65v190" stroke="#a98261" stroke-width="${id === 'plan' && index < 2 ? 1 : 3}"/>`).join('');
  const rows = Array.from({ length: 9 }, (_, n) => `<path d="M138 ${80 + n * 20}H450" stroke="${n % 2 ? '#a94436' : '#2d5064'}" stroke-width="${index === 0 ? 4 : 12}" opacity="${(index + 1) * .28}"/>`).join('');
  const knot = index === 0
    ? 'M279 111v63q0 49-37 49t-36-43q12-32 37-25l57 23 57-23q25-7 37 25 1 43-36 43t-37-49v-63'
    : 'M294 111v63q0 49-47 49t-40-43q11-38 45-23l71 26q48 19 65-14v-58';
  const surface = `<path d="M131 233h339" stroke="#2d5064" stroke-width="18" stroke-linecap="round"/>${Array.from({ length: 16 }, (_, n) => `<path d="M${145 + n * 20} 230v-${id === 'bitirme' && index > 0 ? 52 : 38 + (n * 7 % 25)}" stroke="#a94436" stroke-width="10" stroke-linecap="round"/>`).join('')}`;
  const graphics = id === 'lif' ? fibers : (id === 'dugum' && index < 2)
    ? `<circle cx="244" cy="184" r="24" fill="#b89770"/><circle cx="356" cy="184" r="24" fill="#b89770"/><path d="${knot}" fill="none" stroke="#a94436" stroke-width="11" stroke-linecap="round"/>`
    : (id === 'bitirme' || (id === 'uretim' && index === 2))
      ? surface
      : `${grid}${id === 'plan' && index === 0 ? '<path d="M155 81H433V236H155Z M294 108 354 158 294 211 234 158Z" fill="none" stroke="#a94436" stroke-width="12"/>' : rows}`;
  return `<svg viewBox="0 0 600 310" role="img" aria-label="${escape(title)}: öğretim çizimi">${graphics}</svg>`;
}
