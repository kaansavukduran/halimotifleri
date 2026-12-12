type Point = { x: number; y: number };

export function bindViewer(opener: HTMLButtonElement, image: HTMLImageElement, credit: Element) {
  const fail = () => {
    opener.disabled = true;
    opener.setAttribute('aria-label','Fotoğraf yüklenemedi');
    const label = opener.querySelector('span');
    if (label) label.textContent = 'Fotoğraf yüklenemedi';
    else opener.hidden = true;
  };
  if (image.complete && !image.naturalWidth) fail();
  else image.addEventListener('error',fail,{once:true});
  opener.onclick = () => {
    const dialog = document.createElement('dialog');
    dialog.className = 'photo-dialog';
    dialog.setAttribute('aria-label',image.alt);
    dialog.innerHTML = `<div class="photo-tools">
      <button class="button secondary" aria-label="Uzaklaştır">−</button>
      <button class="button secondary" aria-label="Görüntüyü sığdır">Sığdır</button>
      <button class="button secondary" aria-label="Yaklaştır">+</button>
      <output aria-label="Büyütme oranı"></output>
      <button class="button primary" autofocus>Kapat</button>
    </div>
    <div class="photo-pan" tabindex="0" role="region" aria-label="Büyütülen fotoğraf" aria-describedby="pan-help"></div>
    <p id="pan-help">Çift dokunarak büyüt. Sürükleyerek veya yön tuşlarıyla gezin.</p>`;
    const pan = dialog.querySelector<HTMLElement>('.photo-pan')!;
    const [less, fit, more, close] = dialog.querySelectorAll('button');
    const output = dialog.querySelector('output')!;
    const photo = new Image();
    photo.alt = image.alt;
    photo.draggable = false;
    photo.src = image.currentSrc || image.src;
    photo.onerror = () => { pan.textContent = 'Fotoğraf yüklenemedi.'; };
    pan.append(photo);
    dialog.append(credit.cloneNode(true));
    const main = opener.closest('main')!;
    main.append(dialog);
    let scale = 1;
    // Keep the same point on the textile under a moving pinch or cursor.
    function zoom(value: number, from = {x:pan.clientWidth/2,y:pan.clientHeight/2}, to = from) {
      const x = (pan.scrollLeft + from.x) / pan.scrollWidth;
      const y = (pan.scrollTop + from.y) / pan.scrollHeight;
      scale = Math.min(6,Math.max(1,value));
      photo.style.width = photo.style.height = scale * 100 + '%';
      pan.scrollLeft = x * pan.scrollWidth - to.x;
      pan.scrollTop = y * pan.scrollHeight - to.y;
      less.disabled = scale === 1;
      more.disabled = scale === 6;
      output.value = '%' + Math.round(scale * 100);
      pan.classList.toggle('zoomed',scale > 1);
    }
    const localPoint = (e: MouseEvent) => {
      const box = pan.getBoundingClientRect();
      return {x:e.clientX-box.left,y:e.clientY-box.top};
    };
    const pointers = new Map<number,Point>();
    const distance = (a:Point,b:Point) => Math.hypot(a.x-b.x,a.y-b.y);
    const center = (a:Point,b:Point) => ({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
    pan.onpointerdown = e => {
      if (e.button !== 0 || pointers.size === 2) return;
      pan.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,localPoint(e));
    };
    pan.onpointermove = e => {
      const prev = pointers.get(e.pointerId);
      if (!prev) return;
      const point = localPoint(e);
      pointers.set(e.pointerId,point);
      const other = [...pointers.values()].find(p=>p!==point);
      if (other) {
        const ratio = distance(point,other) / Math.max(1,distance(prev,other));
        zoom(scale * ratio, center(prev,other),center(point,other));
      } else pan.scrollBy(prev.x-point.x,prev.y-point.y);
    };
    pan.onlostpointercapture = e => { pointers.delete(e.pointerId); };
    pan.ondblclick = e => zoom(scale > 1 ? 1 : 2,localPoint(e));
    pan.onwheel = e => {
      if (!e.ctrlKey || !e.deltaY) return;
      e.preventDefault();
      zoom(scale * Math.exp(-e.deltaY / 300),localPoint(e));
    };
    less.onclick = () => zoom(Math.ceil(scale) - 1);
    more.onclick = () => zoom(Math.floor(scale) + 1);
    fit.onclick = () => zoom(1);
    dialog.onkeydown = e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === '+' || e.key === '=') zoom(scale+1);
      else if (e.key === '-') zoom(scale-1);
      else if (e.key === '0') zoom(1);
      else if (e.key === 'ArrowLeft') pan.scrollBy(-64,0);
      else if (e.key === 'ArrowRight') pan.scrollBy(64,0);
      else if (e.key === 'ArrowUp') pan.scrollBy(0,-64);
      else if (e.key === 'ArrowDown') pan.scrollBy(0,64);
      else return;
      e.preventDefault();
    };
    close.onclick = () => dialog.close();
    dialog.onclose = () => {
      dialog.remove();
      (opener.isConnected ? opener : main.querySelector<HTMLElement>('.expand-photo'))?.focus({preventScroll:true});
    };
    dialog.showModal();
    zoom(1);
  };
}
