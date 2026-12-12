import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium, expect } from '@playwright/test';

const url = process.argv[2];
const { version } = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
assert.ok(url && new URL(url).protocol === 'https:', 'Expected the HTTPS Pages deployment URL');
const inventory = JSON.parse(await readFile(new URL('../src/artifacts.json', import.meta.url), 'utf8'))
  .filter(record => record.id.startsWith('aic-'));
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const snapshot = await page.request.get(new URL('museum/catalog.json', url).href);
  {
    const baseline = JSON.parse(await readFile(new URL('./chicago/catalog.json', import.meta.url), 'utf8')).data;
    assert.ok(snapshot.ok(), `Museum snapshot HTTP ${snapshot.status()}`);
    const { data } = await snapshot.json();
    assert.equal(data.length, inventory.length);
    const entries = new Map(data.map(item => [item.id, item]));
    let photos = 0;
    let eligible = 0;
    for (const record of inventory) {
      const entry = entries.get(record.museumId);
      assert.equal(entry?.main_reference_number, record.accession, record.id);
      if (entry.is_public_domain === true && /^[a-f0-9-]{36}$/i.test(entry.image_id ?? '')) eligible++;
      const saved = baseline.find(item => item.id === entry.id);
      if (saved?.local_image && entry.is_public_domain === true && saved.image_id === entry.image_id) {
        assert.equal(entry.local_image, saved.local_image, record.id);
      }
      if (!entry.local_image) continue;
      assert.equal(entry.is_public_domain, true, record.id);
      assert.equal(entry.local_image, `museum/${record.id}.jpg`);
      const photo = await page.request.get(new URL(entry.local_image, url).href);
      assert.ok(photo.ok(), `${record.id} photo HTTP ${photo.status()}`);
      assert.match(photo.headers()['content-type'], /^image\/jpeg\b/);
      const bytes = await photo.body();
      assert.ok(bytes[0] === 255 && bytes[1] === 216 && bytes.at(-2) === 255 && bytes.at(-1) === 217, record.id);
      await photo.dispose();
      photos++;
    }
    if (photos < eligible) console.warn(`::warning title=Museum photo coverage::${photos}/${eligible} eligible Chicago photos are hosted locally.`);
    const example = data.find(entry => entry.local_image);
    if (example) {
      await page.goto(new URL(`#/eser/aic-${example.id}`, url).href);
      await page.locator('.photo-scale img').evaluate(img => img.decode());
      assert.match(await page.locator('.photo-credit').innerText(), /CC0/);
    }
  }
  await page.goto(new URL('#/atlas?bolge=orta-asya', url).href);
  assert.match(await page.locator('.regional-type').first().innerText(), /Pazyryk/);
  assert.equal(await page.locator('.brand svg path').getAttribute('transform'), 'rotate(180 626.5 647.5)');
  await page.goto(new URL('#/atlas?bolge=kuzey-afrika', url).href);
  const rabat = page.locator('.regional-type').filter({ hasText: 'Rabat · Simetrik düğümlü yün halı' });
  // The catalog may replace the provisional atlas card while its lazy image loads.
  await expect(async () => {
    await rabat.scrollIntoViewIfNeeded({ timeout: 3000 });
    await rabat.locator('img').evaluate(img => img.decode(), undefined, { timeout: 3000 });
    assert.match(await rabat.innerText({ timeout: 3000 }), /Yün temel ve yün hav/);
  }).toPass({ timeout: 15000 });
  await rabat.getByRole('link', { name: 'İşaretli fotoğrafı incele' }).click();
  await page.getByRole('heading', { name: 'Rabat düğümlü halısı', level: 1 }).waitFor();
  await page.getByRole('button', { name: 'Mavi baklava', exact: true }).first().click();
  assert.match(await page.locator('#mark-info').innerText(), /Mavi baklava/);
  await page.goto(new URL('#/eser/cma-136909', url).href);
  await page.getByRole('heading', { name: 'Anadolu nişli kilimi' }).waitFor();
  const photo = page.getByRole('img', { name: /Anadolu nişli kilimi/ });
  await photo.waitFor();
  await page.waitForFunction(() => document.querySelector('.photo-scale img')?.naturalWidth > 0);
  await page.getByRole('button', { name: 'Basamaklı niş', exact: true }).first().click();
  assert.match(await page.locator('#mark-info').innerText(), /Kırmızı alanın yukarıda daralarak/);
  await page.getByRole('link', { name: /Atölyede doku/ }).click();
  await page.getByRole('heading', { name: 'Dokuma Atölyesi' }).waitFor();
  await page.getByRole('button', { name: 'Çivit mavisi', exact: true }).click();
  await page.getByRole('button', { name: '1. sıra, 1. konum, hedef Çivit mavisi' }).click();
  await page.getByRole('button', { name: '1. sıra, 1. konum, Çivit mavisi', exact: true }).waitFor();
  await page.goto(new URL('#/motifler?bolge=anadolu', url).href);
  await page.getByRole('link', { name: /^Bereket/ }).click();
  await page.getByRole('heading', { name: 'Bereket', exact: true }).waitFor();
  await page.locator('.motif-reference img').evaluate(img => img.decode());
  assert.equal(await page.locator('#site-version').innerText(), `v${version}`);
  await page.getByRole('navigation', { name: 'İlgili motifler' }).getByRole('link', { name: 'Elibelinde' }).click();
  await page.getByRole('link', { name: /Elibelinde motifli kilim/ }).click();
  await page.waitForFunction(() => document.querySelector('.photo-scale img')?.naturalWidth > 0);
  assert.equal(await page.locator('.photo-mark[aria-label$="Turuncu elibelinde figürü"]').getAttribute('aria-pressed'), 'true');
  await page.goto(new URL('#/motifler?bolge=iran&ara=kitabeli+bordur&isaretli=1', url).href);
  await page.getByRole('link', { name: /^Yazılı bordür/ }).click();
  await page.getByRole('link', { name: /Hayvan mücadeleli İran halısı/ }).click();
  await page.locator('.photo-scale img').evaluate(img => img.decode());
  assert.equal(await page.locator('.photo-mark[aria-label$="İç bordürde şiir kuşağı"]').getAttribute('aria-pressed'), 'true');
  await page.goto(new URL('#/ders/lif', url).href);
  const workshopPhoto = page.getByRole('img', { name: /yün liflerini tutarak/ });
  await workshopPhoto.scrollIntoViewIfNeeded();
  await workshopPhoto.evaluate(img => img.decode());
  await page.goto(new URL('#/motifler?bolge=anadolu&ara=kurt%20agzi', url).href);
  await page.getByRole('link', { name: /^Kurt ağzı/ }).click();
  await page.getByRole('heading', { name: 'Kurt ağzı', exact: true }).waitFor();
  await page.goto(new URL('#/eser/commons-43152960?motif=orgulu-dugum', url).href);
  await page.locator('.photo-scale img').evaluate(img => img.decode());
  assert.equal(await page.getByRole('button', { name: 'Yakın plan', exact: true }).getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('.photo-mark[aria-label$="Bordürde örgülü düğüm"]').getAttribute('aria-pressed'), 'true');
  await page.goto(new URL('#/eser/cma-117289?motif=eye-dazzler-zikzagi', url).href);
  await page.locator('.photo-scale img').evaluate(img => img.decode());
  assert.match(await page.locator('#mark-info').innerText(), /İç içe taraklı zikzaklar/);
  await page.goto(new URL('#/koleksiyon?grup=hali', url).href);
  await page.locator('.archive-groups a[aria-current][href*="grup=hali"]').waitFor();
  const archive = JSON.parse(await readFile(new URL('../public/archive.json', import.meta.url), 'utf8'));
  const counts = await page.locator('.archive-groups small').first().innerText();
  assert.equal(counts, `${archive.length.toLocaleString('tr')} kayıt · ${archive.filter(r=>r.image).length.toLocaleString('tr')} fotoğraf`);
  await page.goto(new URL('#/koleksiyon/met-451024', url).href);
  await page.locator('.archive-details img').evaluate(img => img.decode());
  await page.getByRole('link', { name: 'İplik yolunu tezgâhta izle' }).click();
  assert.equal(await page.getByRole('combobox', {name:'Teknik',exact:true}).inputValue(), 'asymmetric');
  console.log('Published atlas, artifact, archive and workshop flows passed.');
} finally {
  await browser.close();
}
