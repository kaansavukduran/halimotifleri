import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const url = process.argv[2];
assert.ok(url && new URL(url).protocol === 'https:', 'Expected the HTTPS Pages deployment URL');
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(new URL('#/atlas?bolge=orta-asya', url).href);
  assert.match(await page.locator('.regional-type').first().innerText(), /Pazyryk/);
  assert.equal(await page.locator('.brand svg path').getAttribute('transform'), 'rotate(180 626.5 647.5)');
  await page.goto(new URL('#/atlas?bolge=kuzey-afrika', url).href);
  const rabat = page.locator('.regional-type').filter({ hasText: 'Rabat · Simetrik düğümlü yün halı' });
  await rabat.scrollIntoViewIfNeeded();
  await rabat.locator('img').evaluate(img => img.decode());
  assert.match(await rabat.innerText(), /Yün temel ve yün hav/);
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
  console.log('Published artifact-to-workshop flow passed.');
} finally {
  await browser.close();
}
