import { escape, readStorage, writeStorage } from './dom';
import { blank, columns, palette, rows, techniques, transition, validState, type Action, type Pattern, type State, type Technique } from './model.ts';

const key = 'halimotifleri.atolye.v1';
const diamond: Pattern = [
  [2, 2, 2, 1, 1, 2, 2, 2],
  [2, 2, 1, 0, 0, 1, 2, 2],
  [2, 1, 0, 4, 4, 0, 1, 2],
  [2, 2, 1, 0, 0, 1, 2, 2],
  [2, 2, 2, 1, 1, 2, 2, 2],
];
const stripe: Pattern = [[2, 2, 2, 2, 2, 2, 2, 2], [1, 1, 0, 0, 0, 0, 1, 1], [2, 2, 2, 2, 2, 2, 2, 2]];
const patterns: Record<Technique, Pattern> = { symmetric: diamond, asymmetric: diamond, flat: stripe, spanish: diamond, jufti: diamond };

const threading: Record<Technique, { steps: readonly [string, string]; result: string }> = {
  symmetric: {
    steps: ['Sol çözgüyü sar', 'Sağ çözgüyü sar'],
    result: 'İplik iki çözgüyü de sarar. Havın iki ucu, çözgülerin arasından çıkar.',
  },
  asymmetric: {
    steps: ['Sol çözgüyü sar', 'İpliği sağ çözgünün yanından geçir'],
    result: 'İplik sol çözgüyü sarar ve sağ çözgünün yanından geçer. Bu örnek sağa açıktır.',
  },
  spanish: {
    steps: ['Tek çözgünün arkasından geçir', 'İki ucu öne çıkar'],
    result: 'İp tek çözgüyü sarar. Bir çözgü boş kalır. Sonraki sırada düğümler boş kalan çözgülere kayar.',
  },
  jufti: {
    steps: ['Soldaki iki çözgüyü birlikte sar', 'Sağdaki çifti sarıp ortadan çıkar'],
    result: 'Bu simetrik Jufti örneğinde tek düğüm dört çözgüye yayılır. Aynı sayıda çözgü üzerinde daha az düğümle daha geniş bir alan kaplanır.',
  },
  flat: {
    steps: ['Atkıyı sol çözgünün üstünden geçir', 'Atkıyı sağ çözgünün altından geçir'],
    result: 'Renkli atkı bir çözgünün üstünden, diğerinin altından geçer. Düğümlü hav oluşmaz.',
  },
};

const parts = {
  frame: { name: 'Gövde', description: 'Tahta çerçeve, tezgâhın üst ve alt kirişlerini taşır. Çözgü ipleri iki kirişi birbirine bağlar.' },
  warp: { name: 'Çözgü', description: 'Tezgâh boyunca gergin duran ipler. Hav ipliği, düğüm türüne göre bir, iki veya dört çözgünün çevresinden geçebilir.' },
  weft: { name: 'Atkı', description: 'Çözgüler arasından enine geçen iplik. Düğümlü halıda her düğüm sırasının ardından zemin atkısı geçirilir.' },
  pile: { name: 'Hav', description: 'Düğümlerin yüzeye çıkan uçları. Boyları kesilerek yüzey düzlenir. Düz dokumada düğümlü hav oluşmaz.' },
};
export type Part = keyof typeof parts;
export type View = 'front' | 'angle' | 'section';

type Renderer = { separate: (value: number) => void; draw: (state: State, selected: Part, view: View, technique: Technique, progress?: number, color?: number) => void; destroy: () => void; };

export function mountWorkshop(root: HTMLElement, startingTechnique?: string, exercise?: string) {
  const initial: Technique | undefined = Object.hasOwn(techniques, startingTechnique ?? '') ? startingTechnique as Technique : undefined;
  const scope = exercise && initial ? `${exercise}:${initial}` : exercise ?? initial;
  const source = exercise?.replace(':', '/');
  const storageKey = scope ? `${key}:${scope}` : key;
  const archive = readStorage<unknown>(storageKey, null);
  const previous = archive && typeof archive === 'object' ? archive as { technique?: Technique; guided?: boolean; state?: unknown; pattern?: string } : null;
  let technique = previous?.technique && Object.hasOwn(techniques, previous.technique) ? previous.technique : initial ?? 'symmetric';
  let guided = previous?.guided !== false;
  let savedStripe = previous?.pattern === 'stripe';
  let pattern = guided ? (savedStripe ? stripe : patterns[technique]) : undefined;
  let state = validState(previous?.state) && previous.state.row <= (pattern?.length ?? rows) ? previous.state : blank();
  let history: State[] = [];
  let color = 0;
  let part: Part = 'warp';
  let view: View = 'angle';
  let threadProgress: number | undefined;
  let renderer: Renderer | undefined;
  let disposed = false;
  let currentScene = '2d';

  root.innerHTML = `
  <div class="section-heading browse-heading"><h1>Dokuma Atölyesi</h1></div>
  ${scope ? `<p class="text-link"><a href="#/atolye">Kendi dokumana dön</a>${source
    ? ` · <a href="#/${escape(source)}">${source.startsWith('ders/') ? 'Derse dön' : 'Esere dön'}</a>` : ''}</p>` : ''}
      <div class="workshop-settings">
        <label>Teknik<select id="technique">${Object.entries(techniques).map(([id, title]) => `<option value="${id}" ${id === technique ? 'selected' : ''}>${title}</option>`).join('')}</select></label>
        <label>Çalışma<select id="work-mode"><option value="guided" ${guided ? 'selected' : ''}>Rehberli</option><option value="free" ${guided ? '' : 'selected'}>Serbest</option></select></label>
      </div>
  <div class="workshop-layout">
    <section class="studio">
      <div class="studio-bar">
        <div class="segmented" role="group" aria-label="Görselleştirme">
          <button data-scene="2d" aria-pressed="true">2B kesit</button>
          <button data-scene="3d" aria-pressed="false">3B tezgâh</button>
        </div>
        <div class="segmented" role="group" aria-label="Bakış açısı">
          <button data-view="front" aria-pressed="false">Ön</button>
          <button data-view="angle" aria-pressed="true">Açılı</button>
          <button data-view="section" aria-pressed="false">Kesit</button>
        </div>
      </div>
      <div class="studio-visual" id="loom-visual"></div>
      <div class="thread-practice">
        <button type="button" class="button secondary" data-action="thread" aria-describedby="thread-detail">İplik yolunu dene</button>
        <p id="thread-detail" class="muted"></p>
      </div>
      <label class="layer-separation" hidden>3B kesitte iplik katmanlarını ayır
        <input type="range" min="0" max="100" value="0" step="5">
        <small>Katmanların gerçek konumunu görmek için sürgüyü başa al.</small>
      </label>
      <div class="studio-parts" role="group" aria-label="Tezgâh parçaları">
        ${Object.entries(parts).map(([id, item]) => `<button type="button" data-part="${id}" aria-pressed="${part === id}">${item.name}</button>`).join('')}
      </div>
      <p class="part-info" id="part-info"></p>
    </section>
    <section class="studio controls">
      <p id="work-step" class="work-step"></p>
      <p id="color-info"></p>
      <div class="palette" role="group" aria-label="İplik rengi">
        ${palette.map((item, index) => `<button type="button" data-color="${index}" aria-label="${item.name}" title="${item.name}" aria-pressed="${color === index}" style="--swatch:${item.hex}"></button>`).join('')}
      </div>
      <div class="weave-grid" id="weave-grid" role="group" aria-label="Desen ızgarası">${Array.from({ length: rows }, (_, displayRow) => {
        const row = rows - 1 - displayRow;
        return Array.from({ length: columns }, (_, column) => `<button type="button" data-row="${row}" data-cell="${column}"></button>`).join('');
      }).join('')}</div>
      <div class="work-actions"><button class="button secondary" data-action="weft">Atkıyı geçir</button><button class="button primary" data-action="beat">Sırayı sıkıştır</button></div>
      <p id="feedback" class="feedback" role="status"></p>
      <div class="work-utilities"><button type="button" data-action="undo">Geri al</button><button type="button" data-action="reset">Baştan başla</button></div>
    </section>
  </div>
  <nav class="atlas-links" aria-label="Yöresel dokuma örnekleri">
    <a class="chip" href="#/eser/cma-130131">İspanyol düğümü · Alcaraz</a>
    <a class="chip" href="#/eser/cma-130363">Jufti · Kuzeybatı İran</a>
    <a class="chip" href="#/eser/cma-172571">Simetrik · Uşak</a>
    <a class="chip" href="#/eser/cma-108857">Asimetrik · İsfahan</a>
    <a class="chip" href="#/eser/commons-89921933">Düz dokuma · Kuzey Hindistan</a>
  </nav>
  <p class="studio-caption">Öğretim modeli. Her renkli kutu, seçilen tekniğin bir desen konumunu temsil eder. Düz dokuma alıştırmasında renkli atkılardan sonra sabitleyici geçişi simgeler.</p>
  <dialog id="reset-dialog"><form method="dialog"><h2>Dokuma yeniden başlasın mı?</h2><p>Şu anki desen silinecek.</p><div class="work-actions"><button class="button secondary" value="cancel" autofocus>Vazgeç</button><button class="button primary" value="reset">Baştan başla</button></div></form></dialog>`;

  const layers = root.querySelector<HTMLElement>('.layer-separation')!;
  const slider = layers.querySelector('input')!;
  slider.oninput = () => renderer?.separate(Number(slider.value) / 100);
  const visual = root.querySelector<HTMLElement>('#loom-visual')!;
  const step = root.querySelector<HTMLElement>('#work-step')!;
  const feedback = root.querySelector<HTMLElement>('#feedback')!;
  const info = root.querySelector<HTMLElement>('#part-info')!;
  const resetDialog = root.querySelector<HTMLDialogElement>('#reset-dialog')!;
  const threadButton = root.querySelector<HTMLButtonElement>('[data-action="thread"]')!;
  const threadDetail = root.querySelector<HTMLElement>('#thread-detail')!;
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-cell]'));
  let pendingReset: (() => void) | undefined;

  function nextPosition() {
    if (state.row >= (pattern?.length ?? rows) || state.weft) return -1;
    return state.grid[state.row].indexOf(null);
  }

  function suggestColor() {
    const position = nextPosition();
    if (pattern && position >= 0) color = pattern[state.row][position];
  }

  function paint() {
    const limit = pattern?.length ?? rows;
    const position = nextPosition();
    const done = state.row >= limit;
    step.textContent = done ? 'Desen tamamlandı' : `${state.row + 1} / ${limit}. sıra · ${state.weft ? 'Sırayı sıkıştır' : state.grid[state.row].includes(null) ? 'Renkleri yerleştir' : 'Atkıyı geçir'}`;
    for (const cell of buttons) {
      const row = Number(cell.dataset.row);
      const column = Number(cell.dataset.cell);
      cell.hidden = row >= limit;
      const colorIndex = state.grid[row][column];
      const suggested = pattern?.[row]?.[column];
      cell.classList.toggle('current', !done && row === state.row);
      cell.classList.toggle('next-cell', row === state.row && column === position);
      cell.style.setProperty('--cell', colorIndex === null ? (suggested === undefined ? '#eee1ce' : palette[suggested].hex + '43') : palette[colorIndex].hex);
      cell.setAttribute('aria-disabled', String(row !== state.row || state.weft || done));
      cell.setAttribute('aria-label', `${row + 1}. sıra, ${column + 1}. konum, ${colorIndex !== null ? palette[colorIndex].name : suggested !== undefined ? 'hedef ' + palette[suggested].name : 'boş'}`);
      cell.tabIndex = !done && row === state.row ? 0 : -1;
    }
    root.querySelector<HTMLButtonElement>('[data-action="undo"]')!.disabled = history.length === 0;
    info.innerHTML = `<strong>${parts[part].name}</strong> ${part === 'warp' ? threading[technique].result : parts[part].description}`;
    root.querySelectorAll<HTMLButtonElement>('[data-part]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.part === part)));
    root.querySelectorAll<HTMLButtonElement>('[data-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
    root.querySelector<HTMLButtonElement>('[data-action="weft"]')!.disabled = done || state.weft || position >= 0;
    root.querySelector<HTMLButtonElement>('[data-action="beat"]')!.disabled = done || !state.weft;
    const suggested = position >= 0 && pattern ? pattern[state.row][position] : undefined;
    root.querySelector<HTMLElement>('#color-info')!.textContent = 'Seçili iplik · ' + palette[color].name +
      (suggested !== undefined && suggested !== color ? ' · Sıradaki renk ' + palette[suggested].name : '');
    const { steps, result } = threading[technique];
    threadButton.textContent = threadProgress === undefined ? 'İplik yolunu dene'
      : steps[threadProgress] ?? (position < 0 ? 'Yeniden dene' : `${position + 1}. konuma işle`);
    threadButton.disabled = position < 0;
    const target = position >= 0 && pattern ? palette[pattern[state.row][position]].name : '';
    threadDetail.textContent = position < 0 ? step.textContent : threadProgress === 2 ? result
      : threadProgress !== undefined ? `${threadProgress + 1}. hareket · ${palette[color].name}`
      : target ? `Sıradaki iplik · ${target}` : 'Seçili renkle ipliğin izlediği yolu gör.';
    threadDetail.hidden = !threadDetail.textContent;
    layers.hidden = !renderer || view !== 'section';
    root.querySelectorAll<HTMLButtonElement>('[data-color]').forEach(button =>
      button.setAttribute('aria-pressed', String(Number(button.dataset.color) === color)));
    if (renderer) renderer.draw(state, part, view, technique, threadProgress, color);
    if (currentScene === '2d') visual.innerHTML = loomDiagram(state, part, view, technique, threadProgress, color);
  }

  function save() {
    return writeStorage(storageKey, { technique, guided, pattern: savedStripe ? 'stripe' : '', state });
  }

  async function setScene(scene: string) {
    currentScene = scene;
    root.querySelectorAll<HTMLButtonElement>('[data-scene]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.scene === scene)));
    if (scene === '2d') {
      renderer?.destroy();
      renderer = undefined;
      paint();
      return;
    }
    if (renderer) return;
    visual.textContent = '3B tezgâh yükleniyor…';
    try {
      const { makeLoom } = await import('./three');
      if (disposed || currentScene !== '3d' || renderer) return;
      visual.replaceChildren();
      renderer = makeLoom(visual, (value) => { part = value; paint(); });
      renderer.separate(Number(slider.value) / 100);
      paint();
    } catch {
      if (disposed || currentScene !== '3d') return;
      await setScene('2d');
      feedback.textContent = '3B görüntü kullanılamıyor. Aynı dokumaya 2B kesitte devam edebilirsin.';
    }
  }

  function run(action: Action) {
    const result = transition(state, action, technique, pattern);
    if (result.state !== state) {
      const focusedCell = document.activeElement instanceof HTMLButtonElement && document.activeElement.hasAttribute('data-cell');
      history.push(state);
      state = result.state;
      suggestColor();
      threadProgress = undefined;
      const saved = save();
      paint();
      if (state.row >= (pattern?.length ?? rows)) step.focus({preventScroll:true});
      else if (focusedCell && nextPosition() < 0) root.querySelector<HTMLButtonElement>('[data-action="weft"]')!.focus({preventScroll:true});
      else if (action.kind === 'weft') root.querySelector<HTMLButtonElement>('[data-action="beat"]')!.focus({preventScroll:true});
      else if (action.kind === 'beat') root.querySelector<HTMLButtonElement>('.next-cell')?.focus({preventScroll:true});
      feedback.textContent = result.message + (saved ? '' : ' Tarayıcı kaydına erişilemiyor.');
      return;
    }
    feedback.textContent = result.message;
  }

  function reset(callback: () => void) {
    if (state.row === 0 && state.grid[0].every(cell => cell === null)) { callback(); return; }
    pendingReset = callback;
    resetDialog.returnValue = '';
    resetDialog.showModal();
  }

  resetDialog.addEventListener('close', () => {
    if (resetDialog.returnValue === 'reset') pendingReset?.();
    pendingReset = undefined;
    root.querySelector<HTMLSelectElement>('#technique')!.value = technique;
    root.querySelector<HTMLSelectElement>('#work-mode')!.value = guided ? 'guided' : 'free';
  });

  function restart(nextTechnique = technique, nextGuided = guided) {
    if (nextTechnique !== technique) savedStripe = false;
    technique = nextTechnique;
    guided = nextGuided;
    pattern = guided ? (savedStripe ? stripe : patterns[technique]) : undefined;
    state = blank();
    color = 0;
    suggestColor();
    history = [];
    threadProgress = undefined;
    const saved = save();
    paint();
    feedback.textContent = saved ? 'Tezgâh hazır.' : 'Tezgâh hazır. Tarayıcı kaydına erişilemiyor.';
  }

  step.tabIndex = -1;
  root.addEventListener('click', (event) => {
    const target = (event.target as Element).closest<HTMLButtonElement>('button');
    if (!target || target.closest('dialog')) return;
    if (target.dataset.scene) void setScene(target.dataset.scene);
    if (target.dataset.view) {
      view = target.dataset.view as View;
      if (view !== 'section') threadProgress = undefined;
      paint();
    }
    if (target.dataset.part) { part = target.dataset.part as Part; paint(); }
    if (target.dataset.color) {
      color = Number(target.dataset.color);
      threadProgress = undefined;
      paint();
    }
    if (target.hasAttribute('data-cell') && state.row < (pattern?.length ?? rows) && Number(target.dataset.row) === state.row && !state.weft) run({ kind: 'place', column: Number(target.dataset.cell), color });
    switch (target.dataset.action) {
      case 'thread': {
        view = 'section';
        if (visual.getBoundingClientRect().top < 0) visual.scrollIntoView({block:'start'});
        const position = nextPosition();
        if (threadProgress === 2 && position >= 0) {
          if (pattern) color = pattern[state.row][position];
          const prior = state;
          run({ kind: 'place', column: position, color });
          if (prior !== state) threadProgress = undefined;
        } else {
          if (pattern && position >= 0 && threadProgress === undefined) {
            color = pattern[state.row][position];
          }
          threadProgress = threadProgress === undefined || threadProgress === 2 ? 0 : threadProgress + 1;
          const { steps, result } = threading[technique];
          feedback.textContent = steps[threadProgress] ?? result;
        }
        paint();
        break;
      }
      case 'weft': run({ kind: 'weft' }); break;
      case 'beat': run({ kind: 'beat' }); break;
      case 'undo': {
        const prior = history.pop();
        if (prior) { state = prior; suggestColor(); threadProgress = undefined; save(); paint(); feedback.textContent = 'Son işlem geri alındı.'; }
        break;
      }
      case 'reset': reset(() => restart()); break;
    }
  });

  root.querySelector<HTMLSelectElement>('#technique')!.addEventListener('change', (event) => {
    const value = (event.target as HTMLSelectElement).value as Technique;
    reset(() => restart(value));
  });
  root.querySelector<HTMLSelectElement>('#work-mode')!.addEventListener('change', (event) => {
    const value = (event.target as HTMLSelectElement).value === 'guided';
    reset(() => restart(technique, value));
  });

  suggestColor();
  paint();
  return () => { disposed = true; renderer?.destroy(); };
}

function loomDiagram(state: State, selected: Part, view: View, technique: Technique, threadProgress: number | undefined, selectedColor: number) {
  if (view === 'section') return sectionDiagram(state, selected, technique, threadProgress, selectedColor);
  const slant = view === 'angle' ? 42 : 0;
  const line = (x: number, y: number, toX: number, toY: number, stroke: string, width: number) =>
    `<path d="M${x} ${y}L${toX} ${toY}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"/>`;
  const offset = (x: number) => (x - 108) * slant / 373;
  const color = (id: Part, normal: string) => selected === id ? '#bb572f' : normal;
  const count = technique === 'jufti' ? 32 : 16;
  const cords = Array.from({ length: count }, (_, index) => {
    const x = 120 + (index + .5) * 352 / count;
    return line(x, 75 - offset(x), x, 305 - offset(x), color('warp', '#b39773'), 2);
  }).join('');
  const fabric = state.grid.map((row, index) => row.map((item, column) => {
    if (item === null) return '';
    const x = 120 + column * 44;
    const y = 297 - index * 23;
    if (technique === 'spanish') {
      const center = x + (index % 2 ? 33 : 11);
      return line(center, y-offset(center)-16, center, y-offset(center)-4, palette[item].hex, 10);
    }
    return `<path d="M${x},${y - offset(x)}l44,${-44 * slant / 373}v-22l-44,${44 * slant / 373}Z" fill="${palette[item].hex}" opacity=".92"/>`;
  }).join('')).join('');
  const weft = state.grid.map((_, index) => index < state.row || (index === state.row && state.weft)
    ? line(120, 276 - index * 23, 472, 276 - index * 23 - slant, color('weft', '#f0d3a2'), 3) : '').join('');
  return `<svg viewBox="0 0 600 380" role="img" aria-label="${escape(`${techniques[technique]} tezgâhı, ${parts[selected].name} seçili`)}">
    <ellipse cx="300" cy="347" rx="216" ry="17" fill="#6f4730" opacity=".10"/>
    ${line(91, 68, 91, 334, '#69452e', 23)} ${line(490, 68 - slant, 490, 334 - slant, '#69452e', 23)}
    ${line(75, 335, 130, 335, '#65432e', 19)} ${line(465, 335 - slant, 532, 335 - slant, '#65432e', 19)}
    ${line(97, 63, 486, 63 - slant, color('frame', '#9a6745'), 24)}
    ${line(97, 310, 486, 310 - slant, color('frame', '#9a6745'), 24)}
    ${line(98, 55, 484, 55 - slant, '#d1a06f', 2)}
    ${line(98, 302, 484, 302 - slant, '#d1a06f', 2)}
    ${cords}${fabric}${weft}
    ${selected === 'pile' && technique !== 'flat' ? '<text x="300" y="368" text-anchor="middle" fill="#614233" font-size="13">Hav yapısını görmek için Kesit görünümünü aç.</text>' : ''}
    <circle cx="90" cy="64" r="4" fill="#4e3527"/><circle cx="488" cy="${63 - slant}" r="4" fill="#4e3527"/>
  </svg>`;
}

function sectionDiagram(state: State, selected: Part, technique: Technique, threadProgress: number | undefined, color: number) {
  const filled = [...state.grid].reverse().find(row => row.some(color => color !== null));
  const pileColor = filled?.find(color => color !== null) ?? 0;
  const yarn = threadProgress !== undefined ? palette[color].hex : selected === 'pile' ? '#a94436' : palette[pileColor].hex;
  const warp = selected === 'warp' ? '#bd703e' : '#a78a67';
  const weft = selected === 'weft' ? '#a94436' : '#41606b';
  const progress = threadProgress ?? 2;
  const positions = technique === 'spanish' ? [300] : technique === 'jufti' ? [195,255,345,405] : [240,360];
  const path = technique === 'spanish' ? 'M284 94V150C218 177 254 255 300 250C346 255 382 177 316 150V94'
    : technique === 'jufti' ? 'M283 94V184Q283 252 224 252Q143 252 153 189Q160 142 224 153L300 177L376 153Q440 142 447 189Q457 252 376 252Q317 252 317 184V94'
    : technique === 'flat' ? 'M99 205Q176 230 240 205T360 205T503 205'
    : technique === 'symmetric' ? 'M286 94V165q0 76-46 77t-42-48q10-37 42-32l61 20 59-20q32-5 42 32 4 49-42 48t-46-77V94'
    : 'M294 94v79q0 70-51 70t-45-55q11-43 55-25l70 24q38 23 70-13v-80';
  return `<svg viewBox="0 0 600 380" role="img" aria-label="${escape(`${techniques[technique]} iplik kesiti`)}">
    <path d="M108 258H495M108 267H495" stroke="#aa8e6d" stroke-width="3" stroke-dasharray="3 7"/>
    ${technique !== 'flat' ? `<path d="M100 205H500" stroke="${weft}" stroke-width="14" stroke-linecap="round"/>` : ''}
    ${positions.map(x => `<circle data-warp cx="${x}" cy="205" r="${technique === 'jufti' ? 19 : 26}" fill="${warp}" stroke="#6e513b" stroke-width="3"/>`).join('')}
    ${progress > 0 ? `<path data-thread-path d="${path}" pathLength="2" stroke-dasharray="${progress} 2" fill="none" stroke="${yarn}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
    ${technique === 'flat' ? `<circle cx="360" cy="205" r="26" fill="${warp}" stroke="#6e513b" stroke-width="3"/>` : ''}
    <text x="300" y="315" text-anchor="middle" fill="#614233" font-size="19" font-weight="650">${techniques[technique]}</text>
    <text x="300" y="342" text-anchor="middle" fill="#745a46" font-size="14">${positions.length} çözgü çevresinde büyütülmüş iplik yolu</text>
  </svg>`;
}
