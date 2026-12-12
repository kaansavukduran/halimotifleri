import { archiveCard, loadArchive } from './archive';
import { galleryCard } from './exhibits';
import { getRecord, loadCatalog } from './museum';
import { library, saveLibrary } from './saved';

export async function mountLibrary(root: HTMLElement, history: boolean) {
  const data = library();
  const paths = history ? data.recent : data.saved;
  root.innerHTML = `<div class="section-heading"><div><h1>Listem</h1>
    <p>Eserler ve son 24 ziyaret yalnızca bu tarayıcıda saklanır.</p></div></div>
    <nav aria-label="Listem" class="atlas-links">
      <a class="chip" href="#/listem" ${history?'':'aria-current="page"'}>Kaydettiklerim (${data.saved.length})</a>
      <a class="chip" href="#/listem/gecmis" ${history?'aria-current="page"':''}>Son baktıklarım (${data.recent.length})</a>
    </nav>
    ${history ? `<div class="library-actions">
      <button class="button secondary" id="pause-recent">${data.paused?'Geçmişi devam ettir':'Geçmişi duraklat'}</button>
      <button class="button secondary" id="clear-recent" ${paths.length?'':'disabled'}>Geçmişi temizle</button></div>` : ''}
    <p role="status">Eserler yükleniyor…</p><div class="artifact-grid"></div>`;
  const grid = root.querySelector<HTMLElement>('.artifact-grid')!;
  const status = root.querySelector<HTMLElement>('[role=status]')!;
  const action = (selector:string,change:(state:ReturnType<typeof library>)=>void) => {
    root.querySelector(selector)?.addEventListener('click',async()=>{
      const state = library();
      change(state);
      if (!saveLibrary(state)) {
        status.textContent = 'Bu tarayıcıda geçmiş güncellenemedi.';
        return;
      }
      await mountLibrary(root,true);
      root.querySelector<HTMLElement>('#pause-recent')?.focus();
    });
  };
  action('#pause-recent',state=>state.paused=!state.paused);
  action('#clear-recent',state=>state.recent=[]);
  if (!paths.length) {
    status.textContent = history ? 'Geçmişte eser yok.' : 'Bir eseri açıp “Listeme ekle” ile buraya kaydedebilirsin.';
    grid.innerHTML = '<a href="#/eserler" class="text-link">Eser seçkisini incele</a><a class="text-link" href="#/koleksiyon">Dünya koleksiyonunu aç</a>';
    return;
  }
  const needsArchive = paths.some(path=>path.startsWith('koleksiyon/'));
  const [rows] = await Promise.all([
    needsArchive ? loadArchive().catch(()=>null) : [],
    paths.some(path=>path.startsWith('eser/aic-')) ? loadCatalog() : null,
  ]);
  if (!grid.isConnected) return;
  const entries = new Map(rows?.map(row=>[row.id,row]));
  const cards = paths.flatMap(path=>{
    const [source,id] = path.split('/');
    if (source==='eser') {
      const record = getRecord(id);
      return record ? [galleryCard(record)] : [];
    }
    const entry = entries.get(id);
    return entry ? [archiveCard(entry)] : [];
  });
  grid.innerHTML = cards.join('');
  status.textContent = cards.length < paths.length ? 'Bazı kayıtlara şu anda ulaşılamıyor. Listen korunuyor.' : '';
  if (!rows) {
    const retry = document.createElement('button');
    retry.className = 'button secondary';
    retry.textContent = 'Yeniden dene';
    retry.onclick = () => void mountLibrary(root,history);
    status.append(' ',retry);
  }
}
