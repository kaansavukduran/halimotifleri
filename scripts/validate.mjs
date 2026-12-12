import { pairStudies } from '../src/pair-studies.ts';
import { archiveStudies } from '../src/archive-studies.ts';
import { regionalMotifs } from '../src/regional-motifs.ts';
import { regionalTypes } from '../src/regional-types.ts';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const records = JSON.parse(await readFile(new URL('../src/artifacts.json', import.meta.url), 'utf8'));
const map = JSON.parse(await readFile(new URL('../src/map.json', import.meta.url), 'utf8'));
const ids = new Set();
const context = await readFile(new URL('../src/content.ts', import.meta.url), 'utf8');
const motifNames = new Set([...context.matchAll(/\{ id: '([^']+)', title: '[^']+', form:/g)].map(match => match[1]));
assert.equal(records.filter(record => record.id.startsWith('aic-')).length, 24);
assert.ok(motifNames.size >= 12);
for (const motif of regionalMotifs) {
  assert.ok(!motifNames.has(motif.id) && /^[a-z0-9-]+$/.test(motif.id), motif.id);
  assert.ok(motif.regions?.length && motif.regions.every(region => Object.hasOwn(map.points, region)), motif.id);
  assert.match(context, new RegExp(`^  ${motif.source}: \\{ title:`, 'm'), motif.source);
  motifNames.add(motif.id);
}
for (const motif of regionalMotifs) {
  assert.ok(motif.related?.every(id => id !== motif.id && motifNames.has(id)) ?? true, motif.id);
  const drawing = motif.referenceDrawing;
  if (drawing) {
    assert.match(drawing.source, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert.match(drawing.licenseUrl, /^https:\/\/creativecommons\.org\/licenses\//);
    assert.match(drawing.url, /^media\/motifs\/[a-z-]+\.jpg$/);
    assert.ok(drawing.credit && drawing.alt && drawing.width > 0 && drawing.height > 0, motif.id);
    assert.ok((await readFile(new URL('../public/' + drawing.url, import.meta.url))).length > 1000, motif.id);
  }
}
assert.equal(Object.keys(map.points).length, 9);
for (const record of records) {
  if (record.id.startsWith('cma-')) {
    assert.equal(record.id, `cma-${record.museumId}`);
    assert.equal(record.source, `https://clevelandart.org/art/${record.accession}`);
    assert.ok(record.museum && record.image && record.details && record.marks?.length, record.id);
  } else if (record.id.startsWith('commons-')) {
    assert.equal(record.id, `commons-${record.museumId}`);
    assert.ok(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(record.source) || /^https:\/\/www\.metmuseum\.org\/art\/collection\/search\/[0-9]+$/.test(record.source), record.id);
    assert.ok(record.museum && record.image && record.details && record.marks?.length, record.id);
  } else {
    assert.equal(record.id, `aic-${record.museumId}`);
    assert.equal(record.source, `https://www.artic.edu/artworks/${record.museumId}`);
  }
  assert.ok(record.title && record.sourceTitle && record.accession);
  if (record.details?.sortYear !== undefined) {
    assert.ok(Number.isInteger(record.details.sortYear) && record.details.date, record.id);
  }
  assert.ok(!ids.has(record.id), `Duplicate record: ${record.id}`);
  ids.add(record.id);
  assert.ok(record.region === null || Object.hasOwn(map.points, record.region), record.id);
  assert.ok(record.motifs.every(id => motifNames.has(id)), record.id);
  for (const image of [record.image, record.back, record.detail].filter(Boolean)) {
    assert.ok(/^(CC0|Kamu malı|CC BY(?:-SA)? [234]\.\d)$/.test(image.rights), record.id);
    if (image.rights !== 'CC0' || image.licenseUrl) assert.match(image.licenseUrl, /^https:\/\/creativecommons\.org\/(publicdomain|licenses)\//);
    assert.ok(image.credit && image.alt && image.width > 0 && image.height > 0, record.id);
    if (image.url.startsWith('media/')) {
      const bytes = await readFile(new URL('../public/' + image.url, import.meta.url));
      assert.ok(bytes.length > 1000, record.id);
    }
    assert.ok(/^https:\/\/www\.artic\.edu\/iiif\/2\//.test(image.url) || /^media\/(?:museum\/)?[a-zA-Z0-9._-]+$/.test(image.url), record.id);
  }
  for (const mark of record.marks ?? []) {
    assert.ok(mark.view === undefined || mark.view === 'detail' || mark.view === 'back', record.id);
    assert.ok(record[mark.view ?? 'image'], record.id);
    assert.ok(motifNames.has(mark.motif) && record.motifs.includes(mark.motif), record.id);
    assert.ok(Number.isFinite(mark.x) && Number.isFinite(mark.y) && mark.x >= 0 && mark.x <= 1 && mark.y >= 0 && mark.y <= 1, record.id);
    assert.ok(mark.label && mark.note && mark.source.startsWith('https://'), record.id);
  }
}
assert.deepEqual(Object.keys(regionalTypes).sort(), Object.keys(map.points).sort());
const typeArtifacts = new Set();
for (const [region, types] of Object.entries(regionalTypes)) {
  assert.ok(types.length >= 2, region);
  for (const type of types) {
    const record = records.find(item => item.id === type.artifact);
    assert.ok(record?.image && record.marks?.length && record.region === region, type.artifact);
    assert.ok(type.family && type.name && !typeArtifacts.has(type.artifact), type.artifact);
    typeArtifacts.add(type.artifact);
  }
}
console.log(`Validated ${typeArtifacts.size} sourced regional types.`);
console.log(`Validated ${records.length} inventory records and ${motifNames.size} motifs.`);

const archive = JSON.parse(await readFile(new URL('../public/archive.json', import.meta.url), 'utf8'));
const links = new Set(records.map(r => r.source));
const accessions = new Set();
const photos = new Set(await readdir(new URL('../public/archive/', import.meta.url)));
const hashes = new Set();
assert(archive.length >= 5000, 'Missing archive records');
let illustrated = 0;
for (const entry of archive) {
  assert.match(entry.id, /^[a-z]+-[a-z0-9]+(?:-[a-z0-9]+)*$/);
  const accession = JSON.stringify([entry.museum, entry.inv]);
  assert(!accessions.has(accession), entry.id);
  accessions.add(accession);
  assert(!ids.has(entry.id) && !links.has(entry.url), entry.id);
  ids.add(entry.id);
  links.add(entry.url);
  assert.match(entry.url, /^https:\/\//);
  assert(entry.kind && entry.original && entry.museum && entry.inv, entry.id);
  if (entry.start != null) assert(entry.start <= entry.end, entry.id);
  if (entry.image) {
    assert(entry.credit && ['CC0', 'PDM', 'CC BY 4.0'].includes(entry.license), entry.id);
    const image = await readFile(new URL(`../public/archive/${entry.id}.webp`, import.meta.url));
    assert(photos.delete(entry.id + '.webp'), entry.id);
    const digest = createHash('sha256').update(image).digest('hex');
    assert(!hashes.has(digest), entry.id);
    hashes.add(digest);
    assert(image.length > 500 && image.toString('ascii', 8, 12) === 'WEBP', entry.id);
    illustrated++;
  }
}
assert.equal(photos.size, 0, 'Archive contains unreferenced files');
console.log(`Verified ${archive.length} archive sources and ${illustrated} illustrated entries.`);

assert.equal(new Set(archiveStudies.map(row=>row.area)).size, 9);
const studies = new Set();
for (const study of archiveStudies) {
  const row = archive.find(entry=>entry.id===study.artifact);
  assert.ok(row?.image && row.license==='CC0' && row.url===study.source && row.area===study.area,study.artifact);
  assert.ok(study.tradition && study.family && study.subtype && study.reading && study.name);
  assert.ok(!studies.has(row.id),row.id);
  studies.add(row.id);
}
console.log(`Verified ${studies.size} illustrated readings against archive sources.`);

const paired = new Set();
for (const pair of pairStudies) {
  assert.ok(pair.title && pair.text && pair.ids.length===2);
  for (const id of pair.ids) {
    assert.ok(studies.has('met-'+id) && !paired.has(id),pair.title);
    paired.add(id);
  }
}
