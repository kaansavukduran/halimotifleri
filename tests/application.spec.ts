import { expect, test } from '@playwright/test';
import { archiveStudies } from '../src/archive-studies';
import AxeBuilder from '@axe-core/playwright';

test('close-up motifs open on the correct photograph and retain the selected mark', async ({ page }) => {
  await page.goto('./#/motif/orgulu-dugum');
  await page.getByRole('link', { name: /Kral Mu’nun sekiz atını betimleyen Çin halısı/ }).click();
  const photo = page.locator('.photo-scale img');
  const view = page.getByRole('button', { name: 'Yakın plan', exact: true });
  const marker = page.locator('.photo-mark[aria-label$="Bordürde örgülü düğüm"]');
  await expect(view).toHaveAttribute('aria-pressed', 'true');
  await expect(photo).toHaveAttribute('src', /commons-43152961\.webp$/);
  await expect(marker).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Ön yüz', exact: true }).click();
  await expect(marker).toHaveCount(0);
  await view.click();
  await expect(marker).toHaveAttribute('aria-pressed', 'true');
});

test('atlas group filter keeps its selection in a shared regional link', async ({ page }) => {
  await page.goto('./#/atlas?bolge=amerika');
  const family = page.getByLabel('Halı grubu');
  await family.selectOption('Diné yer ve eyer dokumaları');
  await expect(page.locator('.regional-type')).toHaveCount(1);
  await expect(page.locator('.regional-type h4')).toHaveText('Dalgalı kuşaklı halı veya eyer örtüsü');
  await page.reload();
  await expect(family).toHaveValue('Diné yer ve eyer dokumaları');
  await expect(page.locator('.regional-type')).toHaveCount(1);
});

test('motif search keeps region and photo filters when opening an example', async ({ page }) => {
  await page.goto('./#/motifler?bolge=iran');
  await page.getByRole('searchbox', { name: 'Motif ara' }).fill('kitabeli bordur');
  await page.getByRole('checkbox', { name: 'Fotoğrafta işaretli olanlar' }).check();
  await expect(page.locator('#motif-state')).toHaveText('İran · 1 motif');
  await page.getByRole('link', { name: /^Yazılı bordür/ }).click();
  await expect(page.getByRole('heading', { name: 'Yazılı bordür', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: /MAK Viyana/ })).toHaveAttribute('href', /collect-98329/);
  await page.getByRole('link', { name: '← Motif Atlası' }).click();
  await expect(page.getByRole('searchbox', { name: 'Motif ara' })).toHaveValue('kitabeli bordur');
  await expect(page.getByRole('checkbox', { name: 'Fotoğrafta işaretli olanlar' })).toBeChecked();
  await page.getByRole('link', { name: /^Yazılı bordür/ }).click();
  await page.getByRole('link', { name: /Hayvan mücadeleli İran halısı/ }).click();
  await expect(page.locator('.photo-mark[aria-label$="İç bordürde şiir kuşağı"]')).toHaveAttribute('aria-pressed', 'true');
});

test('regional motif atlas shows sourced variants and opens the new kilim at its marker', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./#/atlas?bolge=anadolu');
  await page.getByRole('link', { name: /bölgenin motifleri/i }).click();
  const regions = page.getByRole('navigation', { name: 'Motif bölgeleri' });
  await expect(regions.getByRole('link')).toHaveCount(10);
  await expect(regions.getByRole('link', { name: 'Anadolu' })).toHaveAttribute('aria-current', 'true');
  await page.getByRole('link', { name: /^Bereket/ }).click();
  await expect(page.getByRole('heading', { name: 'Kaynakta belgelenen yorum' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Özgün çizim' })).toHaveAttribute('href', /Fertility_Kilim_Motif/);
  await expect(page.getByRole('link', { name: '← Motif Atlası' })).toHaveAttribute('href', '#/motifler?bolge=anadolu');
  await expect(page.locator('.motif-reference img')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.getByRole('navigation', { name: 'İlgili motifler' }).getByRole('link', { name: 'Elibelinde' }).click();
  await page.getByRole('link', { name: /Elibelinde motifli kilim/ }).click();
  await expect(page.getByRole('button', { name: 'Turuncu elibelinde figürü' }).first()).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#mark-info')).toContainText('Soldaki baş bölümünden');
});

test('South Asian motif details select the matching mark on the licensed dhurrie photo', async ({ page }) => {
  await page.goto('./#/motifler?bolge=guney-asya');
  await expect(page.getByRole('link', { name: /^Bereket/ })).toHaveCount(0);
  await page.getByRole('link', { name: /^Tavus kuşu/ }).click();
  await expect(page.getByText(/zarafet, gurur ve güzellikle/)).toBeVisible();
  await page.getByRole('link', { name: /Kuzey Hindistan’dan tavus kuşlu dhurrie/ }).click();
  await expect(page.locator('.photo-mark[aria-label$="Merkezde tavus kuşu"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#mark-info')).toContainText('Merkezde tavus kuşu');
});

test('catalog, motif and artifact comparison use real records at the Pages base path', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  await page.goto('./#/eserler?ara=Uşak');
  await expect(page.locator('.artifact-card')).toHaveCount(3);
  await page.getByRole('link', { name: /Çift mihraplı Uşak/ }).click();
  await expect(page.getByRole('heading', { name: 'Çift mihraplı Uşak halısı' })).toBeVisible();
  await expect(page.getByText('1964.994', { exact: true }).first()).toBeVisible();
  await page.getByRole('link', { name: /Mihrap ve niş/ }).click();
  await expect(page.getByRole('heading', { name: 'Mihrap ve niş', exact: true })).toBeVisible();
  await page.goto('./#/karsilastir');
  await page.getByLabel('Sağ eser').selectOption('aic-21010');
  await expect(page.getByRole('heading', { name: /Karabağ seccadesi/ })).toBeVisible();
});

test('atlas connects a selected region to its date filters and supports comparison', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  await page.goto('./#/atlas');
  await page.getByRole('navigation', { name: 'Bölge seçimi' }).getByText('Kafkasya').click();
  await expect(page.getByRole('heading', { name: 'Kafkasya', exact: true })).toBeVisible();
  await page.getByLabel('İkinci bölge').selectOption('anadolu');
  await page.getByRole('button', { name: 'Karşılaştır', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Anadolu', exact: true })).toBeVisible();
  await page.getByRole('link', { name: /Erken örnekler/ }).click();
  await expect(page.getByRole('heading', { name: 'Erken örnekler' })).toBeVisible();
  await expect(page.getByLabel('İkinci bölge')).toHaveValue('anadolu');
});

test('periods filter atlas examples and gallery return keeps the active filters', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  await page.goto('./#/atlas?bolge=orta-asya&donem=early');
  await expect(page.locator('.regional-type h4')).toHaveText(/Pazyryk/);
  const group = page.getByLabel('Halı grubu');
  await group.selectOption({ index: 1 });
  const family = await group.inputValue();
  await page.getByRole('link', { name: /Modern üretim/ }).click();
  await expect(group).toHaveValue(family);
  await expect(page.locator('.regional-type').filter({ hasText: 'Pazyryk' })).toHaveCount(0);

  await page.goto('./#/eserler?bolge=anadolu&ara=nisli');
  await page.locator('.artifact-card').filter({ hasText: 'Anadolu nişli kilimi' }).getByRole('link').click();
  await page.getByRole('link', { name: '← Eserler' }).click();
  await expect(page.getByLabel('Eser ara')).toHaveValue('nisli');
  await expect(page.locator('#gallery-region')).toHaveValue('anadolu');
});

test('guided loom validates color, completes a row and restores progress', async ({ page }) => {
  await page.goto('./#/atolye?teknik=flat');
  const cell = page.getByRole('button', { name: '1. sıra, 1. konum, hedef Çivit mavisi' });
  await expect(page.getByRole('button', { name: 'Çivit mavisi', exact: true })).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{ name: 'Kökboya kırmızısı', exact:true }).click();
  await cell.click();
  await expect(page.getByRole('status')).toHaveText('Bu konumda çivit mavisi kullan.');
  await page.getByRole('button', { name: 'Çivit mavisi', exact: true }).click();
  for (let column = 1; column <= 8; column++) {
    await page.getByRole('button', { name: `1. sıra, ${column}. konum, hedef Çivit mavisi` }).press('Enter');
  }
  await page.getByRole('button', { name: 'Atkıyı geçir' }).click();
  await page.getByRole('button', { name: 'Sırayı sıkıştır' }).click();
  await expect(page.locator('#work-step')).toContainText('2 / 3.');
  await page.getByRole('button', { name: 'Geri al' }).click();
  await expect(page.locator('#work-step')).toContainText('1 / 3. sıra · Sırayı sıkıştır');
  await page.getByRole('button', { name: 'Sırayı sıkıştır' }).click();
  await page.reload();
  await expect(page.locator('#work-step')).toContainText('2 / 3.');
  await page.getByRole('button', { name: 'Kesit', exact: true }).click();
  await expect(page.getByRole('img', { name: 'Düz dokuma iplik kesiti' })).toBeVisible();
  await page.getByLabel('Çalışma').selectOption('free');
  await page.getByRole('dialog').getByRole('button', { name: 'Baştan başla' }).click();
  await page.getByRole('button', { name: '1. sıra, 1. konum, boş' }).press('Enter');
  await page.reload();
  await expect(page.getByLabel('Çalışma')).toHaveValue('free');
  await expect(page.getByRole('button', { name: '1. sıra, 1. konum, Kökboya kırmızısı' })).toBeVisible();
});

test('artifact exercises use documented technique and keep independent loom saves', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  await page.goto('./#/atolye');
  await page.getByLabel('Çalışma').selectOption('free');
  await page.getByRole('button', { name: '1. sıra, 1. konum, boş' }).press('Enter');
  await page.goto('./#/eser/cma-108857');
  await page.getByRole('link', { name: 'Atölyede doku' }).click();
  await expect(page.getByLabel('Teknik')).toHaveValue('asymmetric');
  await page.getByRole('button', { name: 'Çivit mavisi', exact: true }).click();
  await page.getByRole('button', { name: '1. sıra, 1. konum, hedef Çivit mavisi' }).click();
  await page.reload();
  await expect(page.getByRole('button', { name: '1. sıra, 1. konum, Çivit mavisi' })).toBeVisible();
  await page.getByRole('link', { name: 'Kendi dokumana dön' }).click();
  await expect(page.getByRole('button', { name: '1. sıra, 1. konum, Kökboya kırmızısı' })).toBeVisible();
});

test('all workshop techniques teach and apply a distinct thread path on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [technique, first, second] of [
    ['spanish', 'Tek çözgünün arkasından geçir', 'İki ucu öne çıkar'],
    ['jufti', 'Soldaki iki çözgüyü birlikte sar', 'Sağdaki çifti sarıp ortadan çıkar'],
    ['symmetric', 'Sol çözgüyü sar', 'Sağ çözgüyü sar'],
    ['asymmetric', 'Sol çözgüyü sar', 'İpliği sağ çözgünün yanından geçir'],
    ['flat', 'Atkıyı sol çözgünün üstünden geçir', 'Atkıyı sağ çözgünün altından geçir'],
  ]) {
    await page.goto(`./#/atolye?teknik=${technique}`);
    await page.getByRole('button', { name: 'Çivit mavisi', exact: true }).press('Enter');
    await page.getByRole('button', { name: 'İplik yolunu dene' }).press('Enter');
    await expect(page.locator('[data-thread-path]')).toHaveCount(0);
    await expect(page.locator('[data-warp]')).toHaveCount(technique === 'spanish' ? 1 : technique === 'jufti' ? 4 : 2);
    await page.getByRole('button', { name: first, exact: true }).press('Enter');
    await expect(page.locator('[data-thread-path]')).toHaveAttribute('stroke-dasharray', '1 2');
    await page.getByRole('button', { name: second, exact: true }).press('Enter');
    await expect(page.locator('[data-thread-path]')).toHaveAttribute('stroke-dasharray', '2 2');
    await page.getByRole('button', { name: '1. konuma işle' }).press('Enter');
    await expect(page.getByRole('button', { name: '1. sıra, 1. konum, Çivit mavisi' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  }
});

test('mobile navigation, course, and accessibility checks', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./#/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bir halı, binlerce düğüm.');
  await expect(page.locator('body')).toHaveCSS('overflow-x', 'visible');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  await page.goto('./#/ders/dugum');
  await page.getByRole('button', { name: 'Sonraki' }).click();
  await expect(page.getByRole('heading', { name: 'Asimetrik düğümü karşılaştır' })).toBeVisible();
  await expect(page.locator('#lesson-copy')).toContainText('bir çözgüyü tam çevreler');
  await page.getByRole('link', { name: 'Asimetrik düğümü uygula' }).click();
  await expect(page.getByLabel('Teknik')).toHaveValue('asymmetric');
  await page.getByRole('link', { name: 'Derse dön' }).click();
  await expect(page.getByRole('heading', { name: 'Halı düğümleri' })).toBeVisible();
});

test('all twelve lessons offer a marked example and uninterrupted reading on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('./#/dersler');
  await page.evaluate(() => localStorage.setItem('halimotifleri.dersler', '["lif"]'));
  await page.reload();
  await expect(page.locator('.lessons-list a')).toHaveCount(12);
  await expect(page.locator('main')).not.toContainText('Tamamlandı');
  await page.getByRole('link', { name: /Liften ipliğe/ }).click();
  for (const [id, title] of [
    ['lif', 'Liften ipliğe'], ['plan', 'Desenden tezgâha'], ['duz', 'Düz dokuma'],
    ['dugum', 'Halı düğümleri'], ['bitirme', 'Bitirme ve bakım'], ['uretim', 'El ve makine üretimi'],
    ['kusak', 'Kuşakları sırayla okumak'], ['siklik', 'Düğüm sıklığı'], ['renk', 'Kilimde renk birleşimleri'],
    ['simetri', 'Ağacın iki yanında simetri'], ['merkez', 'Madalyonun katmanları'], ['savonnerie', 'Savonnerie’de renk ve hacim'],
  ]) {
    await expect(page).toHaveURL(new RegExp('#/ders/' + id + '$'));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    await expect(page.locator('#lesson-copy')).not.toBeEmpty();
    await expect(page.locator('main form, main input[type=radio]')).toHaveCount(0);
    await expect(page.locator('main')).not.toContainText('Kontrol et');
    const example = page.locator('.lesson-example');
    await expect(example.getByRole('heading')).toBeVisible();
    await example.locator('img').scrollIntoViewIfNeeded();
    await example.locator('img').evaluate(img => (img as HTMLImageElement).decode());
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
    await example.getByRole('link').click();
    await expect(page.locator('.photo-mark[aria-pressed=true]')).toHaveCount(1);
    await page.goBack();
    await page.locator('.lesson-continue a').click();
  }
  await expect(page.getByRole('heading', { name: 'Dokuma Atölyesi' })).toBeVisible();
});

test('static catalog renders an eligible photo and keeps a restricted record image-free', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  const image = '0d3f5a1c-e5ec-4562-853c-5d02405e7d62';
  await page.route('**/museum/catalog.json', route => route.fulfill({ json: {
    data: [
      { id: 22030, date_display: 'Test catalog date', date_start: 1600, date_end: 1699, is_public_domain: true, image_id: image, local_image: 'museum/aic-22030.jpg' },
      { id: 65990, is_public_domain: false, image_id: image, local_image: 'museum/aic-65990.jpg' },
    ],
  } }));
  await page.route('**/museum/aic-22030.jpg', route => route.fulfill({ path: 'public/media/atolye-deseni-kucuk.webp', contentType: 'image/webp' }));
  await page.goto('./#/eser/aic-22030');
  await expect(page.getByRole('img', { name: 'Çift mihraplı Uşak halısı' })).toBeVisible();
  await expect(page.getByText('Test catalog date')).toBeVisible();
  await page.getByRole('slider', { name: 'Yakınlaştır' }).press('ArrowRight');
  await expect(page.locator('.photo-scale')).toHaveCSS('--zoom', '1.25');
  await page.goto('./#/eser/aic-65990');
  await expect(page.locator('#object-media img')).toHaveCount(0);
});

test('partial Chicago snapshot requests missing IDs and reports incomplete coverage', async ({ page }) => {
  await page.route('**/museum/catalog.json', route => route.fulfill({ json: {
    data: [{ id: 22030, date_display: 'Yerel tarihleme' }],
  } }));
  let requested: string[] = [];
  await page.route('https://api.artic.edu/**', route => {
    requested = new URL(route.request().url()).searchParams.get('ids')!.split(',');
    return route.fulfill({ json: { data: [{ id: 65990, date_display: 'Canlı tarihleme' }] } });
  });
  await page.goto('./#/eserler');
  await expect(page.getByRole('status')).toContainText('2/24');
  expect(requested).toHaveLength(23);
  expect(requested).not.toContain('22030');
  await page.goto('./#/eser/aic-65990');
  await expect(page.getByText('Canlı tarihleme', { exact: true })).toBeVisible();
  await page.goto('./#/eser/aic-22030');
  await expect(page.getByText('Yerel tarihleme', { exact: true })).toBeVisible();
});

test('a licensed Cleveland photograph displays its annotated motif at every zoom', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  await page.goto('./#/eser/cma-136909');
  const image = page.getByRole('img', { name: /Anadolu nişli kilimi/ });
  await expect.poll(() => image.evaluate(element => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  const marker = page.getByRole('button', { name: 'Basamaklı niş', exact: true }).first();
  await marker.press('Enter');
  await expect(marker).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#mark-info')).toContainText('Kırmızı alanın yukarıda daralarak sivrildiği hattı izle.');
  await page.getByRole('slider', { name: 'Yakınlaştır' }).press('ArrowRight');
  await expect(marker).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.photo-scale')).toHaveCSS('--zoom', '1.25');
  await expect(page.getByRole('link', { name: 'CC0' })).toHaveAttribute('href', 'https://creativecommons.org/publicdomain/zero/1.0/');
  await expect(page.getByRole('link', { name: /Özgün fotoğraf/ })).toHaveAttribute('href', /^https:\/\/openaccess-cdn\.clevelandart\.org\//);
});

test('catalog combines regions, technique and material and links to sourced motifs', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  await page.goto('./#/eserler?bolge=amerika&teknik=duz&malzeme=yun');
  await expect(page.locator('.artifact-card')).toHaveCount(9);
  await page.getByLabel('Kullanım ve eser türü').selectOption('ortu');
  await expect(page.locator('.artifact-card')).toHaveCount(5);
  await page.getByRole('link', { name: /Moki şeritli omuz örtüsü/ }).click();
  await expect(page.getByRole('heading', { name: 'Kültürel bağlam' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Müze yorumu' })).toHaveAttribute('href', 'https://clevelandart.org/art/1921.564');
  await page.getByRole('link', { name: 'Moki şeritleri', exact: true }).click();
  await expect(page.getByText(/Moki’nin kökeni belirsizdir/)).toBeVisible();
});

test('East Asian and North African photographs have selectable motifs and attributable sources', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  const cases = [
    { region: 'dogu-asya', title: 'Qing dönemi ejderhalı sütun halısı', marker: 'Kıvrılan ejderha', heading: 'Qing tapınağı için sütun halısı', license: 'CC BY 2.5', href: 'https://creativecommons.org/licenses/by/2.5' },
    { region: 'kuzey-afrika', title: 'Memlük madalyonlu halısı', marker: 'İç içe merkez madalyonu', heading: 'Memlük halısında merkez düzeni', license: 'CC0', href: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en' },
  ];
  for (const item of cases) {
    await page.goto(`./#/eserler?bolge=${item.region}`);
    await page.getByRole('link', { name: new RegExp(item.title) }).click();
    const photo = page.locator('.photo-scale img');
    await expect.poll(() => photo.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const shape = page.getByRole('button', { name: item.marker, exact: true }).first();
    await shape.press('Enter');
    await expect(page.locator('#mark-info')).toContainText(item.marker);
    await expect(page.getByRole('heading', { name: item.heading })).toBeVisible();
    await expect(page.getByRole('link', { name: item.license, exact: true })).toHaveAttribute('href', item.href);
    await expect(page.getByRole('link', { name: 'Yorumun kaynağı' })).toHaveAttribute('href', /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  }
});

test('all atlas regions expose photographed rug types with sourced technical information', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  await page.setViewportSize({ width: 390, height: 844 });
  const regions = ['anadolu', 'iran', 'kafkasya', 'orta-asya', 'guney-asya', 'dogu-asya', 'kuzey-afrika', 'avrupa', 'amerika'];
  for (const region of regions) {
    await page.goto(`./#/atlas?bolge=${region}`);
    const types = page.getByRole('region', { name: 'Bölgenin halı türleri' });
    await expect(types).toBeVisible();
    expect(await types.getByRole('heading', { level: 4 }).count()).toBeGreaterThan(1);
    const years = await types.locator('.regional-type').evaluateAll(cards => cards.map(card => {
      const year = card.getAttribute('data-year');
      return year ? Number(year) : Number.POSITIVE_INFINITY;
    }));
    expect(years).toEqual([...years].sort((a, b) => a - b));
    const first = types.locator('.regional-type').first();
    await expect(first.getByText('Malzeme', { exact: true })).toBeVisible();
    await expect(first.getByText('Dokuma tekniği', { exact: true })).toBeVisible();
    await expect(first.getByText('Kullanım amacı', { exact: true })).toBeVisible();
    await expect(first.getByRole('link', { name: 'Eserin kaynağı' })).toHaveAttribute('href', /^https:\/\//);
  }
  await page.goto('./#/atlas?bolge=guney-asya');
  const kashmir = page.locator('.regional-type').filter({ hasText: 'Bin çiçekli paşmina' });
  await kashmir.scrollIntoViewIfNeeded();
  await expect.poll(() => kashmir.locator('img').evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(kashmir.getByText(/Ebü’l-Fazl/)).toBeVisible();
  await kashmir.getByRole('link', { name: 'İşaretli fotoğrafı incele' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Bin çiçek bezemeli yün halı' })).toBeVisible();
  await expect(page.getByText('Paşmina (ince keçi lifi)', { exact: true })).toBeVisible();
});


test('the museum gallery preserves regional chronology and leaves undated artifacts last', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  await page.goto('./#/eserler?bolge=orta-asya');
  const cards = page.locator('.artifact-card');
  await expect(cards.first()).toContainText('Pazyryk');
  const years = await cards.evaluateAll(items => items.map(item => {
    const year = item.getAttribute('data-year');
    return year ? Number(year) : Number.POSITIVE_INFINITY;
  }));
  expect(years[0]).toBeLessThan(0);
  expect(years).toEqual([...years].sort((a, b) => a - b));
  await page.goto('./#/atlas?bolge=kuzey-afrika');
  await expect(page.getByRole('heading', { name: 'Tarihi belirlenemeyen örnekler' })).toBeVisible();
  await expect(page.locator('.regional-type').last()).toHaveAttribute('data-year', '');
});

test('header and favicon use the inverted rust-colored emblem', async ({ page }) => {
  await page.route('https://api.artic.edu/**', route => route.abort());
  await page.goto('./#/atlas');
  const logo = page.locator('.brand svg path');
  await expect(logo).toHaveAttribute('transform', 'rotate(180 626.5 647.5)');
  await expect(logo).toHaveCSS('fill', 'rgb(164, 62, 46)');
  const favicon = await page.locator('link[rel=icon]').evaluate(link => (link as HTMLLinkElement).href);
  const response = await page.request.get(favicon);
  expect(await response.text()).toContain('rotate(180 626.5 647.5)');
});

test('type index connects local traditions and subtypes to the marked example', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('./#/atlas');
  await page.getByRole('link', { name: 'Halı türlerini keşfet' }).click();
  await expect(page.getByRole('status')).toContainText((61 + archiveStudies.length) + ' fotoğraflı örnek');
  await expect(page.locator('.type-index article')).toHaveCount(36);
  await page.getByLabel('İnceleme biçimi').selectOption('motif');
  await expect(page.getByRole('status')).toContainText('61 fotoğraflı örnek');
  await page.getByLabel('Yöre veya gelenek').selectOption('Şirvan');
  await expect(page.locator('.type-index article')).toHaveCount(2);
  await page.getByLabel('Alt tür veya desen').selectOption('Baklavalı');
  await page.reload();
  await expect(page.locator('.type-index article')).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await page.getByRole('link', { name: 'Şirvan · Baklavalı halı', exact: true }).click();
  await expect(page.locator('h1')).toHaveText('Baklavalı Şirvan halısı');
});

test('world archive retains search and shows licensed images with original museum data', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./#/koleksiyon');
  await expect(page.locator('.archive-grid article')).toHaveCount(24);
  await page.getByRole('link', { name: 'Sayfa 2', exact: true }).click();
  await expect(page.locator('.archive-pages [aria-current]')).toHaveText('2');
  await page.getByLabel('Arşivde ara').fill('50.190.1');
  await page.locator('.archive-grid a[href*="/met-451024"]').click();
  await expect(page.locator('h1')).toContainText('50.190.1');
  await page.locator('.archive-details img').evaluate(img => (img as HTMLImageElement).decode());
  await expect(page.locator('.photo-credit')).toContainText('CC0');
  await expect(page.getByRole('link', { name: 'Kurum kaydını aç' })).toHaveAttribute('href', /search\/451024$/);
  await page.locator('.back-link').click();
  await expect(page.getByLabel('Arşivde ara')).toHaveValue('50.190.1');
  await page.getByLabel('Arşivde ara').fill('uydurulmuşbaşlık');
  await expect(page.getByRole('status')).toContainText('kayıt yok');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});

test('archive comparison survives filtering and a shared link', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('./#/koleksiyon/met-451024');
  await page.getByRole('link', { name: 'Karşılaştırmaya ekle' }).click();
  await page.getByRole('combobox', { name: 'Kurum', exact: true }).selectOption('Minneapolis Institute of Art');
  await page.getByRole('link', { name: 'Yan yana incele' }).first().click();
  await expect(page.locator('.pair-facts')).toContainText('Minneapolis Institute of Art');
  await page.reload();
  await expect(page.locator('.pair-facts')).toContainText('50.190.1');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await page.getByRole('link', { name: 'İkinci eseri değiştir' }).click();
  await expect(page.getByRole('combobox', { name: 'Kurum', exact: true })).toHaveValue('Minneapolis Institute of Art');
});

test('each museum study moves between a detail, the full textile and its source', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const id of ['kusak','siklik','renk','simetri','merkez','savonnerie']) {
    await page.goto('./#/ders/' + id);
    const visual = page.locator('.study-photo');
    await expect(visual).toBeVisible();
    const views = new Set<string | null>();
    for (let n=0; n<3; n++) {
      if (n) await page.locator('#lesson-next').click();
      views.add(await visual.getAttribute('viewBox'));
      await expect(page.locator('#lesson-copy')).not.toBeEmpty();
    }
    expect(views.size).toBe(3);
    await page.getByRole('button', {name:'Bütününü göster'}).click();
    await expect(visual).toHaveAttribute('viewBox', /^0 0 /);
    await page.getByRole('button', {name:'Ayrıntıya yaklaş'}).click();
    await expect(page.locator('#step-number')).toHaveText('3/3');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  }
});

test('Spanish and Jufti museum examples open the corresponding loom', async ({page}) => {
  for (const [id,technique] of [['cma-130131','spanish'],['cma-130363','jufti']]) {
    await page.goto('./#/eser/'+id);
    await page.getByRole('link',{name:'Atölyede doku'}).click();
    await expect(page.getByRole('combobox',{name:'Teknik',exact:true})).toHaveValue(technique);
    await page.getByRole('button',{name:'İplik yolunu dene'}).click();
    await expect(page.getByRole('button',{name:'Çivit mavisi',exact:true})).toHaveAttribute('aria-pressed','true');
  }
});

test('museum chronology filters intersecting ranges and keeps dates in the share link', async ({page})=>{
  await page.goto('./#/tarih');
  await expect(page.locator('.history-walk li')).toHaveCount(12);
  await page.getByRole('link',{name:'1900 sonrası kayıtlar'}).click();
  await page.getByLabel('Başlangıç yılı').fill('1640');
  await page.getByLabel('Bitiş yılı').fill('1641');
  await page.getByRole('combobox',{name:'Sıralama'}).selectOption('Eski');
  await page.reload();
  await expect(page.getByLabel('Başlangıç yılı')).toHaveValue('1640');
  const cards=page.locator('.archive-grid article');
  await expect(cards.first()).toBeVisible();
  const dates=await cards.evaluateAll(items=>items.map(el=>[Number(el.getAttribute('data-start')),Number(el.getAttribute('data-end'))]));
  expect(dates.every(([a,b],i)=>a<=1641 && b>=1640 && (!i||a>=dates[i-1][0]))).toBe(true);
  await page.getByLabel('Başlangıç yılı').fill('1800');
  await expect(page.getByRole('status')).toContainText('sonra olamaz');
  await expect(cards).toHaveCount(0);
});

test('archive groups separate related weavings and preserve the filter on mobile', async ({page}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('./#/koleksiyon');
  const groups = page.getByRole('navigation', { name: 'Kayıt grupları' });
  await expect(groups.locator('a')).toHaveCount(5);
  await groups.getByRole('link', { name: /^Halı ve yaygılar/ }).click();
  await expect(groups.locator('[aria-current]')).toContainText('Halı ve yaygılar');
  await page.getByRole('combobox', {name:'Görsel',exact:true}).selectOption('Fotoğraflı');
  await page.reload();
  await expect(groups.locator('[aria-current]')).toContainText('Halı ve yaygılar');
  await expect(page.locator('.archive-grid article img')).toHaveCount(24);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await groups.getByRole('link', { name: /^Ryijy/ }).click();
  await expect(groups.locator('[aria-current]')).toContainText('Ryijy');
  await page.getByLabel('Arşivde ara').fill('Vellamo-ryijy');
  await page.locator('a[href*="/fin-7c3fc4cf50b7e1"]').first().click();
  await expect(page.locator('.reading')).toContainText('Ryijy ve uzun hav');
  await expect(page.locator('.photo-credit')).toContainText('Katriina Linna');
  await page.locator('.back-link').click();
  await expect(groups.locator('[aria-current]')).toContainText('Ryijy');
  await expect(page.getByLabel('Arşivde ara')).toHaveValue('Vellamo-ryijy');
});

test('archive links a documented knot directly to its loom and back', async ({page}) => {
  await page.goto('./#/koleksiyon/met-451024');
  await expect(page.locator('.reading h2')).toHaveText('Asimetrik düğüm');
  await page.getByRole('link',{name:'İplik yolunu tezgâhta izle'}).click();
  await expect(page.getByRole('combobox',{name:'Teknik',exact:true})).toHaveValue('asymmetric');
  await page.getByRole('link',{name:'Esere dön'}).click();
  await expect(page.locator('h1')).toContainText('50.190.1');
  await page.goto('./#/koleksiyon/chndm-1969-62-12-b');
  await expect(page.locator('.reading')).toContainText('Parçadan bütüne');
});

test('long lists return to the selected result and filters stay within reach', async ({page}) => {
  await page.setViewportSize({width:360,height:800});
  await page.goto('./#/turler');
  const item = page.locator('.type-index article h2 a').nth(31);
  await item.evaluate(a=>a.scrollIntoView({block:'center'}));
  const y = await page.evaluate(()=>scrollY);
  expect(y).toBeGreaterThan(1500);
  await item.click();
  await page.getByRole('link',{name:'← Halı türleri'}).click();
  await expect(item).toBeInViewport();
  await expect(item).toBeFocused();
  await expect.poll(async()=>Math.abs(await page.evaluate(()=>scrollY)-y)).toBeLessThan(5);
  await page.getByRole('button',{name:/Filtreler/}).click();
  await expect(page.getByRole('searchbox')).toBeFocused();
  await expect(page.getByRole('searchbox')).toBeInViewport();
  await page.locator('.archive-shortcut').click();
  await page.getByRole('link',{name:'Sayfa 2',exact:true}).click();
  await expect(page.locator('.archive-grid article').first()).toBeInViewport();
  const card=page.locator('.archive-grid article > a').nth(17);
  await card.click();
  await expect(page.locator('.archive-details')).toBeVisible();
  await page.goBack();
  await expect(card).toBeInViewport();
  await expect(page.locator('.archive-pages [aria-current]')).toHaveText('2');
});

test('lesson bookmark keeps step and framing without gating the next lesson', async ({page})=>{
  await page.setViewportSize({width:360,height:800});
  await page.goto('./#/ders/siklik');
  await page.locator('#lesson-next').click();
  await page.getByRole('button',{name:'Bütününü göster'}).click();
  await page.reload();
  await expect(page.locator('#step-number')).toHaveText('2/3');
  await expect(page.locator('.study-photo')).toHaveAttribute('viewBox',/^0 0 /);
  await page.locator('.back-link').click();
  await page.getByRole('link',{name:/Kaldığın yer · Düğüm sıklığı/}).click();
  await expect(page.locator('#step-number')).toHaveText('2/3');
  await page.locator('.lesson-example a').click();
  await page.getByRole('link',{name:'← Derse dön'}).click();
  await expect(page.locator('#step-number')).toHaveText('2/3');
  await page.locator('.lesson-continue a').click();
  await expect(page.locator('h1')).toHaveText('Kilimde renk birleşimleri');
  await expect(page.locator('#step-number')).toHaveText('1/3');
});

test('archive photo zoom works in place and restores keyboard focus',async({page})=>{
  await page.setViewportSize({width:320,height:640});
  await page.goto('./#/koleksiyon/met-451024');
  const open=page.locator('.open-photo');
  await open.click();
  const viewer = page.getByRole('dialog');
  await expect(viewer).toBeVisible();
  await viewer.getByRole('button',{name:'Yaklaştır'}).click();
  const pan=viewer.locator('.photo-pan');
  expect(await pan.evaluate(el=>el.scrollWidth/el.clientWidth)).toBeCloseTo(2);
  await viewer.getByRole('button',{name:'Görüntüyü sığdır'}).click();
  expect(await pan.evaluate(el=>el.scrollWidth/el.clientWidth)).toBeCloseTo(1);
  await page.keyboard.press('Escape');
  await expect(viewer).toHaveCount(0);
  await expect(open).toBeFocused();
});

test('archive comparison can be cancelled without losing a changed filter',async({page})=>{
  await page.goto('./#/koleksiyon?ara=50.190.1');
  await page.getByRole('link',{name:'Karşılaştırmaya ekle'}).first().click();
  await expect(page.locator('.pair-picked')).toBeVisible();
  await expect(page.getByRole('searchbox')).toHaveValue('');
  await page.getByRole('combobox',{name:'Bölge',exact:true}).selectOption('Anadolu');
  await page.getByRole('link',{name:'Seçimi kaldır'}).click();
  await expect(page.locator('.pair-picked')).toHaveCount(0);
  await expect(page.getByRole('combobox',{name:'Bölge',exact:true})).toHaveValue('Anadolu');
});

test('small screens keep the navigation, loom and collection within the viewport',async({page})=>{
  await page.setViewportSize({width:320,height:680});
  await page.route('https://api.artic.edu/**',route=>route.abort());
  for (const [url,selector] of [['eserler','#gallery-results article'],['koleksiyon','.archive-grid article'],['dersler','.lesson-group'],['atolye','#technique']]) {
    await page.goto('./#/'+url);
    await expect(page.locator(selector).first()).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth),url).toBe(320);
  }
  await expect(page.getByRole('button',{name:'İplik yolunu dene'})).toBeInViewport();
  await expect(page.locator('#loom-visual')).toBeInViewport();
  await expect(page.getByRole('button',{name:'Atkıyı geçir'})).toBeDisabled();
  await page.locator('.next-cell').click();
  await expect(page.locator('.next-cell')).toHaveAttribute('data-cell','1');
});

test('mobile atlas period controls lead directly to dated examples', async ({page})=>{
  await page.setViewportSize({width:360,height:800});
  await page.goto('./#/atlas');
  await page.locator('#atlas-region').selectOption({label:'Orta Asya'});
  await expect(page.locator('.atlas-detail h2')).toHaveText('Orta Asya');
  await page.locator('#atlas-period').selectOption({label:'Erken örnekler'});
  await page.locator('#see-period').click();
  await expect(page.locator('#regional-family')).toBeFocused();
  await expect(page.locator('.regional-type h4').first()).toBeInViewport();
  await expect(page.locator('.regional-type h4').first()).toContainText('Pazyryk');
});

test('home offers a real marked textile, direct archive search and lesson resume', async ({ page }) => {
  await page.setViewportSize({width:360,height:800});
  await page.goto('./#/');
  await page.locator('.home-cover').click();
  await expect(page.locator('#mark-info')).toContainText('Dilimli göl');
  await page.goto('./#/ders/lif');
  await page.locator('#lesson-next').click();
  await page.locator('.brand').click();
  await expect(page.locator('.resume-reading')).toContainText('Liften ipliğe · 2. adım');
  await page.locator('#home-term').fill('50.190.1');
  await page.locator('#home-term').press('Enter');
  await expect(page.locator('.archive-grid')).toContainText('Polonaise Carpet');
});

test('mobile archive keeps filters across groups and accepts museum spellings',async({page})=>{
  await page.setViewportSize({width:320,height:680});
  await page.goto('./#/koleksiyon?ara=Uşak');
  const search=page.getByRole('searchbox');
  const status=page.locator('.result-tools p');
  await expect(status).toContainText('fotoğraf');
  const result=await status.innerText();
  await search.fill('Oushak');
  await expect(status).toHaveText(result);
  await page.getByRole('combobox',{name:'Görsel',exact:true}).selectOption('Fotoğraflı');
  await page.locator('.archive-groups a').nth(1).click();
  await expect(search).toHaveValue('Oushak');
  await expect(page.locator('.active-filters button')).toHaveCount(2);
  await page.getByRole('button',{name:/Arşivde ara .*kaldır/}).click();
  await expect(search).toHaveValue('');
  await expect(page.locator('.archive-grid img')).toHaveCount(24);
  await search.press('Enter');
  await expect(page.locator('.result-tools')).toBeFocused();
  await page.reload();
  await expect(page.getByRole('combobox',{name:'Görsel',exact:true})).toHaveValue('Fotoğraflı');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test('full screen inspection supports keyboard, dragging and a return to the motif',async({page})=>{
  await page.setViewportSize({width:320,height:680});
  await page.goto('./#/eser/cma-164835?motif=gol');
  const expand = page.getByRole('button',{name:'Tam ekran'});
  await expand.click();
  const dialog=page.getByRole('dialog');
  await expect(dialog.locator('.photo-credit')).toContainText('CC0');
  await expect(dialog.locator('img')).toHaveAttribute('src',await page.locator('.photo-scale img').evaluate(el=>(el as HTMLImageElement).src));
  await page.keyboard.press('=');
  const pan=dialog.locator('.photo-pan');
  const before=await pan.evaluate(el=>el.scrollLeft);
  expect(before).toBeGreaterThan(80);
  await page.mouse.move(100,240);
  await page.mouse.down();
  await page.mouse.move(175,240,{steps:5});
  await page.mouse.up();
  await expect.poll(()=>pan.evaluate(el=>el.scrollLeft)).toBeLessThan(before-55);
  await page.keyboard.press('0');
  await expect(dialog.locator('output')).toHaveText('%100');
  await pan.dblclick();
  await expect(dialog.locator('output')).toHaveText('%200');
  await page.keyboard.press('Escape');
  await expect(expand).toBeFocused();
  await expect(page.locator('.photo-mark[aria-pressed=true]')).toBeVisible();
});

test('a personal list reunites selected and archival pieces independently of recent history',async({page})=>{
  await page.setViewportSize({width:320,height:680});
  await page.goto('./#/koleksiyon/met-451024');
  await page.getByRole('button',{name:'Listeme ekle'}).click();
  await page.goto('./#/eser/cma-164835');
  await page.getByRole('button',{name:'Listeme ekle'}).click();
  await page.locator('.library-link').click();
  await page.reload();
  const cards=page.locator('.artifact-grid article');
  await expect(cards).toHaveCount(2);
  await cards.last().locator('a').click();
  await page.getByRole('button',{name:'Listemden çıkar'}).click();
  await page.getByRole('link',{name:/Listeme dön/}).click();
  await expect(cards).toHaveCount(1);
  await page.getByRole('link',{name:/Son baktıklarım/}).click();
  await expect(cards).toHaveCount(2);
  await page.getByRole('button',{name:'Geçmişi duraklat'}).click();
  await page.getByRole('button',{name:'Geçmişi temizle'}).click();
  await page.goto('./#/eser/cma-164835');
  await page.goto('./#/listem/gecmis');
  await expect(cards).toHaveCount(0);
  await page.getByRole('link',{name:/Kaydettiklerim/}).click();
  await expect(cards).toHaveCount(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test('storage denied shows an explanation without claiming the work was saved',async({page})=>{
  await page.addInitScript(()=>{Storage.prototype.setItem=()=>{throw new Error('denied');};});
  await page.goto('./#/eser/cma-164835');
  const button=page.getByRole('button',{name:'Listeme ekle'});
  await button.click();
  await expect(page.locator('.save-work')).toContainText('kaydedilemedi');
  await expect(button).toBeVisible();
});

test('markers announce their visible numbers and mobile views pass accessibility checks',async({page})=>{
  await page.setViewportSize({width:360,height:800});
  await page.goto('./#/eser/cma-164835');
  await expect(page.locator('.photo-mark').first()).toHaveAccessibleName('1. Dilimli göl birimleri');
  await page.getByRole('button',{name:'Listeme ekle'}).click();
  for (const hash of ['eser/cma-164835','listem','koleksiyon?ara=Uşak']) {
    await page.goto('./#/'+hash);
    if(hash.startsWith('koleksiyon')) await expect(page.locator('.archive-grid img').first()).toBeVisible();
    const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);
  }
});

test('type index connects sourced readings to nine regions and archive photos',async({page})=>{
  await page.setViewportSize({width:320,height:760});
  await page.goto('./#/turler?incele=arsiv');
  const types = page.locator('.type-index article');
  await expect(page.getByRole('status')).toContainText(archiveStudies.length + ' fotoğraflı örnek');
  await expect(types).toHaveCount(36);
  await expect(page.locator('[name=bolge] option')).toHaveCount(10);
  await page.getByRole('searchbox').fill('soumak');
  await expect(types).toHaveCount(4);
  await page.getByRole('searchbox').fill('sumak geometrik');
  await expect(types).toHaveCount(1);
  await page.getByRole('link',{name:'Arşivde incele',exact:true}).click();
  await expect(page.locator('.reading').first()).toContainText('sarma hareketi');
  await expect(page.locator('.archive-details img')).toHaveAttribute('src',/met-447487.webp/);
  await expect(page.locator('.archive-details a[href*="metmuseum"]')).toHaveAttribute('href',/447487$/);
  await page.locator('.back-link').click();
  await expect(types).toHaveCount(1);
  await expect(page.getByRole('searchbox')).toHaveValue('sumak geometrik');
  await page.goto('./#/koleksiyon?ara=Gabbeh');
  await expect(page.locator('.archive-grid')).toContainText('Batı İran · Gabbeh');
});

test('type pages keep the selection, restore the card and reset when searching',async({page})=>{
  await page.setViewportSize({width:320,height:680});
  await page.goto('./#/turler?incele=motif');
  await page.getByRole('link',{name:'Sayfa 2'}).click();
  const cards=page.locator('.type-index article');
  await expect(cards).toHaveCount(25);
  await expect(cards.first()).toBeInViewport();
  await page.reload();
  await expect(page.locator('.archive-pages [aria-current]')).toHaveText('2');
  const item=cards.nth(3).locator('h2 a');
  await item.click();
  await page.locator('.back-link').click();
  await expect(item).toBeFocused();
  await page.getByRole('searchbox').fill('hereke');
  await expect(page).not.toHaveURL(/sayfa=/);
  await expect(cards.first()).toContainText('Hereke');
  await page.getByRole('searchbox').press('Enter');
  await expect(page.locator('.result-tools')).toBeFocused();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test('each regional reading list links to its photograph and original museum source',async({page})=>{
  await page.setViewportSize({width:360,height:780});
  for(const area of new Set(archiveStudies.map(study=>study.area))) {
    const examples = archiveStudies.filter(study=>study.area===area);
    const record = examples.at(-1)!;
    const query = new URLSearchParams({incele:'arsiv',bolge:area});
    await page.goto('./#/turler?'+query);
    await expect(page.getByRole('status')).toContainText(examples.length+' fotoğraflı örnek');
    const card = page.locator('.type-index article').filter({has:page.locator('a[href="#/koleksiyon/'+record.artifact+'"]')});
    await expect(card.getByRole('link',{name:'Kaynak'})).toHaveAttribute('href',record.source);
    await card.getByRole('link',{name:'Arşivde incele',exact:true}).click();
    await expect(page.locator('h1')).toHaveText(record.name);
    await expect(page.locator('.reading').first()).toContainText(record.reading);
    await page.locator('.archive-details img').evaluate(img=>(img as HTMLImageElement).decode());
    await page.locator('.back-link').click();
    await expect(card.getByRole('link',{name:'Arşivde incele',exact:true})).toBeFocused();
  }
});

test('sumak includes the museum spelling soumak without losing the original description',async({page})=>{
  await page.goto('./#/koleksiyon?ozellik=Sumak');
  const results=page.locator('.archive-grid article');
  await expect(results).toHaveCount(6);
  await page.getByRole('searchbox').fill('soumak');
  await expect(results).toHaveCount(6);
  await page.locator('a[href*="/met-450755"]').first().click();
  await expect(page.locator('.facts')).toContainText('soumak weave');
  await expect(page.locator('.reading').last()).toContainText('Sumakta ipliğin yolu');
});

test('guided comparisons explain both photographs and survive a shared link',async({page})=>{
  await page.setViewportSize({width:320,height:690});
  await page.goto('./#/turler');
  await page.locator('.study-pairs summary').click();
  await page.getByRole('link',{name:'Ejderha deseni, iki teknik'}).click();
  await page.reload();
  await expect(page.locator('.pair-guide')).toContainText('simetrik düğüm');
  await expect(page.locator('.pair-photos img')).toHaveCount(2);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
  await page.locator('.pair-photos h2 a').first().click();
  await page.getByRole('link',{name:/Yan yana oku · Ejderha/}).click();
  await expect(page.locator('.pair-guide')).toContainText('atkıların');
});

test('regional spellings find the same objects in the guide and in the archive',async({page})=>{
  for(const [name,id] of [['Khotan','447507'],['Kashgar','447494'],['Samarqand','445278']]){
    for(const path of ['turler','koleksiyon']){
      await page.goto('./#/'+path+'?ara='+name);
      await expect(page.locator('a[href^="#/koleksiyon/met-'+id+'"]').first()).toBeVisible();
    }
  }
});

test('uncertain museum fibre alternatives remain attributed and labelled', async({page})=>{
  await page.goto('./#/koleksiyon/met-451045');
  await expect(page.locator('.facts')).toContainText('Wool, cotton, or linen');
  await expect(page.locator('.facts')).toContainText('olasılıklar dâhil');
  await expect(page.locator('.reading').first()).toContainText('üç olasılık');
});

test('Ghiordes and single-warp knots open the corresponding loom from European examples',async({page})=>{
  for (const [id,technique] of [['222094','symmetric'],['451462','spanish']]) {
    await page.goto('./#/koleksiyon/met-'+id);
    await page.getByRole('link',{name:'İplik yolunu tezgâhta izle'}).click();
    await expect(page.getByLabel('Teknik')).toHaveValue(technique);
    await expect(page.getByRole('link',{name:'Esere dön'})).toHaveAttribute('href',new RegExp(id));
  }
});

test('archive readings are searchable and filterable independently of all photos',async({page})=>{
  await page.setViewportSize({width:320,height:660});
  await page.goto('./#/turler');
  await page.getByRole('link',{name:/açıklamalı eseri arşivde/}).click();
  const status=page.getByRole('status');
  await expect(status).toContainText(archiveStudies.length+' sonuç');
  await expect(page.locator('.archive-grid article').filter({hasText:'Türkçe okuma'})).toHaveCount(24);
  await page.getByRole('combobox',{name:'Bölge',exact:true}).selectOption('Amerika');
  await page.reload();
  await expect(status).toContainText(archiveStudies.filter(item=>item.area==='Amerika').length+' sonuç');
  await page.getByRole('searchbox').fill('devegiller');
  await expect(page.locator('.archive-grid a[href^="#/koleksiyon/met-315787"]')).toBeVisible();
  await page.getByRole('button',{name:/Görsel .*kaldır/}).click();
  await expect(page.getByRole('searchbox')).toHaveValue('devegiller');
  await expect(page.getByRole('combobox',{name:'Bölge',exact:true})).toHaveValue('Amerika');
});
