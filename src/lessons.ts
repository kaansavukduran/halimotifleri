import { artifacts, lessons, sources, type Photo } from './content';
import { arrow, asset, escape, sourceLink, readStorage, writeStorage } from './dom';
import { imageTag } from './exhibits';

type Lesson = typeof lessons[number];

const lessonPhotos: Partial<Record<Lesson['id'], { title: string; text: string; image: Photo }>> = {
  lif: {
    title: 'Ravangla’da yün eğirme',
    text: 'Hindistan’ın Sikkim eyaletindeki bu atölyede dokumacı, bir elinde kabarık bir yün demeti tutuyor. İki elinin arasında lifler inceliyor. Eğirme düzeneğinin verdiği büküm, lifleri bir arada tutuyor.',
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

const bookmarkKey = 'halimotifleri.son-ders';
type Bookmark = { id: string; step: number; close: boolean };

export function bookmark() {
  const saved = readStorage<Bookmark | null>(bookmarkKey, null);
  const lesson = lessons.find(item => item.id === saved?.id);
  if (!lesson || !saved || !Number.isInteger(saved.step) || saved.step < 1 || saved.step > lesson.steps.length) return;
  return { lesson, step: saved.step, close: saved.close !== false };
}

export function renderLessons() {
  const saved = bookmark();
  const list = (items: Lesson[]) => items.map(lesson => {
    const image = lessonPhotos[lesson.id]?.image ?? artifacts.find(r => r.id === lesson.example.artifact)?.image;
    return `<a href="#/ders/${lesson.id}">${image ? `<img loading="lazy" src="${asset(image.url)}" alt="">` : ''}
      <div><h3>${lesson.title}</h3><p>${lesson.intro}</p></div>${arrow}</a>`;
  }).join('');
  const studies = lessons.filter(item => 'focus' in item);
  return `<div class="section-heading browse-heading"><h1>Üretim Dersleri</h1></div>
    ${saved ? `<a class="resume-reading" href="#/ders/${saved.lesson.id}">Kaldığın yer · ${saved.lesson.title} · ${saved.step}. adım ${arrow}</a>` : ''}
    <section class="lesson-group"><h2>Liften bitmiş halıya</h2>
      <div class="lessons-list">${list(lessons.filter(item => !('focus' in item)))}</div></section>
    <section class="lesson-group"><h2>Müze eserlerini yakından oku</h2>
      <div class="lessons-list">${list(studies)}</div></section>`;
}

export function renderLesson(lesson: Lesson) {
  const source = sources[lesson.source];
  const photo = lessonPhotos[lesson.id];
  const example = lesson.example;
  const record = artifacts.find(item => item.id === example.artifact)!;
  const next = lessons[lessons.indexOf(lesson) + 1];
  return `<a class="back-link" href="#/dersler">← Üretim Dersleri</a>
    <div class="section-heading lesson-heading"><div><h1>${lesson.title}</h1><p>${lesson.intro}</p></div></div>
    <div class="lesson-layout">
      <section class="studio lesson-visual"><div id="lesson-diagram"></div><div class="lesson-control"><label for="lesson-step">Adım <span id="step-number"></span></label><input id="lesson-step" type="range" min="1" max="${lesson.steps.length}" step="1" value="1"></div></section>
      <section class="lesson-copy"><div aria-live="polite" aria-atomic="true"><h2 id="lesson-title"></h2><p id="lesson-copy"></p></div>
        <div class="work-actions step-actions"><button class="button secondary" id="lesson-prev">Önceki</button><button class="button primary" id="lesson-next">Sonraki</button></div>
        <div id="study-credit"></div>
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
    <section class="lesson-example" aria-labelledby="example-title">
      <div>
        <p class="kicker">KOLEKSİYONDAN</p>
        <h2 id="example-title">${example.title}</h2>
        <p>${example.text}</p>
      </div>
      <a href="#/eser/${record.id}?motif=${example.motif}">
        ${record.image ? imageTag(record.image, false) : ''}
        <span>${escape(record.title)} ${arrow}</span>
      </a>
    </section>
    <nav class="lesson-continue" aria-label="Dersler arasında gezin">
      ${next ? `<a href="#/ders/${next.id}"><span class="kicker">SONRAKİ DERS</span>${next.title} ${arrow}</a>`
        : `<a href="#/atolye">Dokuma Atölyesi’ne geç ${arrow}</a>`}
    </nav>`;
}

export function bindLesson(root: HTMLElement, lesson: Lesson) {
  const prev = root.querySelector<HTMLButtonElement>('#lesson-prev')!;
  const next = root.querySelector<HTMLButtonElement>('#lesson-next')!;
  const slider = root.querySelector<HTMLInputElement>('#lesson-step')!;

  const record = artifacts.find(r => r.id === lesson.example.artifact)!;
  const visual = root.querySelector<HTMLElement>('#lesson-diagram')!;
  const saved = bookmark();
  const resume = saved?.lesson.id === lesson.id ? saved : undefined;
  let close = resume?.close ?? true;
  function draw(index: number) {
    const [title, details] = lesson.steps[index];
    root.querySelector<HTMLElement>('#lesson-title')!.textContent = title;
    root.querySelector<HTMLElement>('#lesson-copy')!.textContent = details;
    root.querySelector<HTMLElement>('#step-number')!.textContent = `${index + 1}/${lesson.steps.length}`;
    if ('focus' in lesson) {
      const mark = record.marks!.find(m => m.motif === lesson.focus[index])!;
      const image = record.image!;
      const {width: w, height: h} = image;
      const scale = close ? .46 : 1;
      const offset = (fraction: number) => Math.min(1-scale, Math.max(0, fraction-scale/2));
      const box = [w*offset(mark.x), h*offset(mark.y), w*scale, h*scale];
      visual.innerHTML = `<svg class="study-photo" viewBox="${box.join(' ')}" role="img" aria-label="${escape(mark.note)}">
        <image href="${asset(image.url)}" width="${w}" height="${h}"/>
        <circle cx="${w*mark.x}" cy="${h*mark.y}" r="${Math.min(w,h)*scale*.055}" stroke="white" stroke-width="3" fill="none" vector-effect="non-scaling-stroke"/>
        <circle cx="${w*mark.x}" cy="${h*mark.y}" r="${Math.min(w,h)*scale*.055}" stroke="#292623" stroke-width="1" fill="none" vector-effect="non-scaling-stroke"/>
      </svg>
      <div class="study-caption"><strong>${escape(mark.label)}</strong>
        <button class="button secondary" type="button">${close ? 'Bütününü göster' : 'Ayrıntıya yaklaş'}</button></div>`;
      root.querySelector<HTMLElement>('#study-credit')!.innerHTML = `<p class="photo-credit">${escape(image.credit)} · ${sourceLink(image.licenseUrl || 'https://creativecommons.org/publicdomain/zero/1.0/', image.rights)} · ${sourceLink(record.source, 'Eser kaydı')}</p>`;
      visual.querySelector('button')!.onclick = () => {
        close = !close;
        draw(index);
        visual.querySelector('button')!.focus({preventScroll:true});
      };
    } else visual.innerHTML = diagram(lesson.id, index, title);
    slider.value = String(index + 1);
    slider.setAttribute('aria-valuetext', `${index + 1}. adım: ${title}`);
    history.replaceState({...history.state, lessonStep: index + 1, close}, '');
    writeStorage(bookmarkKey, {id: lesson.id, step: index + 1, close});
    prev.disabled = index === 0;
    next.disabled = index === lesson.steps.length - 1;
  }

  prev.addEventListener('click', () => draw(Number(slider.value) - 2));
  next.addEventListener('click', () => draw(Number(slider.value)));
  slider.addEventListener('input', () => draw(Number(slider.value) - 1));
  const step = history.state?.lessonStep;
  if (typeof history.state?.close === 'boolean') close = history.state.close;
  draw(Number.isInteger(step) && step >= 1 && step <= lesson.steps.length ? step - 1 : (resume?.step ?? 1) - 1);
}

function flatWeave(step: number) {
  const spacing = step === 2 ? 16 : 32;
  const count = step === 0 ? 2 : 6;
  const warp = Array.from({ length: 10 }, (_, col) => 120 + col * 40);
  const threads = warp.map(x => `<path d="M${x} 36V274" stroke="#a98261" stroke-width="11"/>`);
  for (let row = 0; row < count; row++) {
    const y = 155 + ((count - 1) / 2 - row) * spacing;
    const edge = 200 + Math.min(row, count - 1 - row) * 40;
    const left = step === 0 ? 96 : edge;
    const right = step === 0 ? 504 : 600 - edge;
    threads.push(`<path d="M${left} ${y}H${right}" stroke="#a94436" stroke-width="15"/>`);
    if (step > 0) {
      threads.push(`<path d="M102 ${y}H${left - 3} M${right + 3} ${y}H498" stroke="#2d5064" stroke-width="15"/>`);
    }
    // Every other warp passes in front of the weft, alternating on the next row.
    for (let col = row % 2; col < warp.length; col += 2) {
      threads.push(`<path d="M${warp[col]} ${y - 8}v16" stroke="#a98261" stroke-width="11"/>`);
    }
  }
  return threads.join('');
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
  const graphics = id === 'duz' ? flatWeave(index) : id === 'lif' ? fibers : (id === 'dugum' && index < 2)
    ? `<circle cx="244" cy="184" r="24" fill="#b89770"/><circle cx="356" cy="184" r="24" fill="#b89770"/><path d="${knot}" fill="none" stroke="#a94436" stroke-width="11" stroke-linecap="round"/>`
    : (id === 'bitirme' || (id === 'uretim' && index === 2))
      ? surface
      : `${grid}${id === 'plan' && index === 0 ? '<path d="M155 81H433V236H155Z M294 108 354 158 294 211 234 158Z" fill="none" stroke="#a94436" stroke-width="12"/>' : rows}`;
  return `<svg viewBox="0 0 600 310" role="img" aria-label="${escape(title)}: öğretim çizimi">${graphics}</svg>`;
}
