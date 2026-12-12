import { readStorage, writeStorage } from './dom';

const key = 'halimotifleri:listem:v1';
type Library = { saved: string[]; recent: string[]; paused: boolean };
const ids = (data: unknown): string[] => Array.isArray(data)
  ? [...new Set(data.filter(id=>typeof id === 'string' && /^(eser|koleksiyon)\/[a-z0-9-]+$/.test(id)))]
  : [];

export function library(): Library {
  const data = readStorage<Partial<Library> | null>(key,null);
  return {saved:ids(data?.saved),recent:ids(data?.recent).slice(0,24),paused:data?.paused === true};
}

export function saveLibrary(data: Library) {
  return writeStorage(key,data);
}

export const saveControl = `<div class="save-work">
  <button type="button" class="button secondary"></button>
  <span role="status"></span></div>`;

export function bindSave(root: HTMLElement, path: string) {
  const button = root.querySelector<HTMLButtonElement>('.save-work button')!;
  const status = root.querySelector<HTMLElement>('.save-work span')!;
  const paint = (saved: boolean) => {
    button.textContent = saved ? 'Listemden çıkar' : 'Listeme ekle';
  };
  const data = library();
  if (!data.paused && data.recent[0] !== path) {
    data.recent = [path,...data.recent.filter(id=>id!==path)].slice(0,24);
    saveLibrary(data);
  }
  paint(data.saved.includes(path));
  button.onclick = () => {
    const current = library();
    const remove = current.saved.includes(path);
    current.saved = remove ? current.saved.filter(id=>id!==path) : [path,...current.saved];
    if (!saveLibrary(current)) {
      status.textContent = 'Bu tarayıcıya kaydedilemedi. Depolama iznini ve boş alanı kontrol et.';
      return;
    }
    paint(!remove);
    status.textContent = remove ? 'Listenden çıkarıldı.' : 'Bu tarayıcıda kaydedildi.';
  };
}
