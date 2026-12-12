// Remember a list position in its own browser history entry. The same search
// can appear several times in the back stack at different scroll positions.
type Point = { y: number; href: string; occurrence: number; top: number };
type Trip = { from: string; to: string; label?: string; jump?: string };
let trip: Trip | undefined;
const listLabels: Record<string, string> = {
  atlas: 'Dünya Halı Atlası', turler: 'Halı türleri', tarih: 'Çağlar boyunca halı',
  ders: 'Derse dön', motif: 'Motife dön', eserler: 'Eserler', motifler: 'Motif Atlası',
  koleksiyon: 'Dünya koleksiyonu', listem:'Listeme dön',
};

export function watchNavigation(main: HTMLElement) {
  history.scrollRestoration = 'manual';
  main.addEventListener('submit', event => {
    if (!(event.target instanceof HTMLFormElement)) return;
    if (event.target.closest('.home-search')) {
      trip = {from: '#/', to: location.hash, jump: '.result-tools'};
      return;
    }
    if (event.target.id !== 'region-comparison') return;
    const second = new FormData(event.target).get('karsilastir');
    if (second && location.hash.includes('karsilastir=')) {
      trip = {from: '', to: location.hash, jump: '#compare-regions-title'};
    }
  });
  main.addEventListener('click', event => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest('a');
    const href = link?.getAttribute('href');
    if (!link || !href?.startsWith('#/') || href === location.hash) return;
    if (link.hasAttribute('data-return')) {
      event.preventDefault();
      history.back();
      return;
    }
    const from = location.hash || '#/';
    const section = from.split(/[/?]/)[1];
    const detail = /^#\/(eser|motif|koleksiyon)\//.test(href);
    const label = detail && !new URLSearchParams(from.split('?')[1]).has('ikinci') && !from.startsWith('#/koleksiyon/') ? listLabels[section] : undefined;
    const jump = link.closest('.archive-pages') ? '.result-tools'
      : link.closest('.timeline, .history') && href.startsWith('#/atlas?') ? '.history'
      : link.closest('[aria-label="Bölge seçimi"]') ? '.atlas-board' : undefined;
    trip = {from, to: new URL(href,location.href).hash, label, jump};
    const occurrence = [...main.querySelectorAll('a')].filter(a => a.getAttribute('href') === href).indexOf(link);
    history.replaceState({...history.state, point: { y: scrollY, href, occurrence, top: link.getBoundingClientRect().top }}, '');
  });
}

export function startNavigation() {
  const next = trip?.to === location.hash ? trip : undefined;
  trip = undefined;
  if (next?.label) history.replaceState({returnTo: next}, '');
  return { ...history.state, jump: next?.jump };
}

export function finishNavigation(root: HTMLElement, state: {point?: Point; returnTo?: Trip; jump?: string}) {
  if (!root.isConnected) return;
  const back = root.querySelector<HTMLAnchorElement>('.back-link');
  if (back && state.returnTo?.label && state.returnTo.to === location.hash) {
    back.href = state.returnTo.from;
    back.textContent = '← ' + state.returnTo.label;
    back.dataset.return = '';
  }
  const point = state.point;
  if (point) {
    const item = [...root.querySelectorAll<HTMLAnchorElement>('a')].filter(a=>a.getAttribute('href')===point.href)[point.occurrence];
    item?.focus({preventScroll:true});
    window.scrollTo(0, item ? scrollY + item.getBoundingClientRect().top - point.top : point.y);
  } else if (state.jump) {
    const target = root.querySelector<HTMLElement>(state.jump);
    if (target) {
      target.tabIndex = -1;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    }
  }
}

// The result count stays alongside a way back to the filters on long lists.
export function bindListTools(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>('.gallery-filters, .motif-filters');
  const status = root.querySelector<HTMLElement>('[role=status]');
  if (!form || !status) return;
  const bar = document.createElement('div');
  bar.className = 'result-tools';
  status.before(bar);
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = '↑ Filtreler';
  button.onclick = () => {
    form.scrollIntoView({ block: 'start' });
    form.querySelector<HTMLInputElement>('input[type=search]')?.focus({preventScroll:true});
  };
  bar.append(status, button);
}
