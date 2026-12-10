import { readFileSync, writeFileSync } from 'node:fs';
import { geoEquirectangular, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

const atlas = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-110m.json', import.meta.url), 'utf8'));
const projection = geoEquirectangular().center([0, 12]).scale(127).translate([400, 205]);
const path = geoPath(projection).digits(1);
const locations = {
  anadolu: [34, 40], iran: [54, 31], kafkasya: [49, 50], 'orta-asya': [83, 51],
  'guney-asya': [77, 22], 'dogu-asya': [108, 42], 'kuzey-afrika': [-4, 25],
  avrupa: [15, 57], amerika: [-112, 34],
};
const points = Object.fromEntries(Object.entries(locations).map(([id, coordinates]) => [id, projection(coordinates).map(Math.round)]));
writeFileSync(new URL('../src/map.json', import.meta.url), JSON.stringify({ outline: path(feature(atlas, atlas.objects.land)), points }) + '\n');
