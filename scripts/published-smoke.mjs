import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const url = process.argv[2];
assert.ok(url && new URL(url).protocol === 'https:', 'Expected the HTTPS Pages deployment URL');
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(new URL('#/eser/aic-22030', url).href);
  await page.getByRole('heading', { name: 'Çift mihraplı Uşak halısı' }).waitFor();
  await page.getByRole('link', { name: /Müze koleksiyonunda aç/ }).waitFor();
  await page.getByRole('link', { name: /Atölyede doku/ }).click();
  await page.getByRole('heading', { name: 'Dokuma Atölyesi' }).waitFor();
  await page.getByRole('button', { name: 'Çivit mavisi', exact: true }).click();
  await page.getByRole('button', { name: '1. sıra, 1. konum, hedef Çivit mavisi' }).click();
  await page.getByRole('button', { name: '1. sıra, 1. konum, Çivit mavisi', exact: true }).waitFor();
  console.log('Published artifact-to-workshop flow passed.');
} finally {
  await browser.close();
}
