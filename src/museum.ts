import { artifacts, type Artifact, type MuseumDetails, type Photo } from './content';
import { asset } from './dom';

export interface RecordView extends Artifact {
  details?: MuseumDetails;
  image?: Photo;
}

interface ObjectRecord {
  id: number;
  main_reference_number?: string;
  date_display?: string;
  date_start?: number;
  date_end?: number;
  place_of_origin?: string;
  medium_display?: string;
  dimensions?: string;
  image_id?: string;
  is_public_domain?: boolean;
  thumbnail?: { width?: number; height?: number; alt_text?: string };
  credit_line?: string;
  local_image?: string;
}

const fields = 'id,main_reference_number,date_display,date_start,date_end,place_of_origin,medium_display,dimensions,image_id,is_public_domain,thumbnail,credit_line';
const chicagoRecords = artifacts.filter(artifact => artifact.id.startsWith('aic-'));
const records = new Map<string, RecordView>(artifacts.map(artifact => [artifact.id, artifact]));

export const museumName = (record: RecordView) => record.museum ?? 'Art Institute of Chicago';

export function featuredRecords() {
  return [...catalog()].sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image))).slice(0, 3);
}

export const chicagoTotal = chicagoRecords.length;
let catalogRequest: Promise<number> | undefined;

export function getRecord(id: string) {
  return records.get(id);
}

export function catalog() {
  return [...records.values()];
}

function usableText(text?: string) {
  return typeof text === 'string' ? text.trim() : '';
}

export function deriveRegion(place: string) {
  if (/turkey|turkiye|türkiye|anatolia/i.test(place)) return 'anadolu';
  if (/iran|persia/i.test(place)) return 'iran';
  if (/caucas|georgia|azerbaijan|armenia|dagestan/i.test(place)) return 'kafkasya';
  if (/turkmen|uzbek|mongolia|afghanistan|kazakhstan|kyrgyz|tajik|central asia/i.test(place)) return 'orta-asya';
  if (/india|pakistan|bangladesh|sri lanka|nepal/i.test(place)) return 'guney-asya';
  if (/china|tibet|japan|korea/i.test(place)) return 'dogu-asya';
  if (/morocco|egypt|tunisia|algeria|libya|north africa/i.test(place)) return 'kuzey-afrika';
  if (/united states|new mexico|arizona|mexico|peru|canada|navajo|north america/i.test(place)) return 'amerika';
  if (/france|england|united kingdom|britain|italy|finland|sweden|norway|denmark|spain|portugal|germany|netherlands|europe/i.test(place)) return 'avrupa';
  return null;
}

function applyRecord(artifact: Artifact, item: ObjectRecord) {
  if (item.id !== artifact.museumId) return;
  const place = usableText(item.place_of_origin);
  const finiteDate = (year?: number) => Number.isInteger(year) ? year! : null;
  const details: MuseumDetails = {
    date: usableText(item.date_display), start: finiteDate(item.date_start), end: finiteDate(item.date_end),
    place, medium: usableText(item.medium_display), dimensions: usableText(item.dimensions),
  };
  const width = item.thumbnail?.width;
  const height = item.thumbnail?.height;
  const imageId = item.image_id;
  const image = item.is_public_domain === true && typeof imageId === 'string' && /^[a-f0-9-]{36}$/i.test(imageId)
    ? {
        url: item.local_image === `museum/${artifact.id}.jpg` ? asset(item.local_image) : `https://www.artic.edu/iiif/2/${imageId}/full/843,/0/default.jpg`,
        width: typeof width === 'number' && width > 0 ? width : 843,
        height: typeof height === 'number' && height > 0 ? height : 843,
        alt: usableText(item.thumbnail?.alt_text) || artifact.title,
        rights: 'CC0' as const,
        credit: usableText(item.credit_line) || 'Art Institute of Chicago',
      }
    : undefined;
  records.set(artifact.id, { ...artifact, region: artifact.region ?? deriveRegion(place), details: artifact.details ?? details, image: artifact.image ?? image });
}

async function requestCatalog(url: string, timeout: number, pending: Map<number, Artifact>) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(timeout) });
    if (!response.ok) return;
    const body = await response.json() as { data?: ObjectRecord[] };
    if (!Array.isArray(body.data)) return;
    for (const item of body.data) {
      if (!item) continue;
      const artifact = pending.get(item.id);
      if (!artifact || (item.main_reference_number && item.main_reference_number !== artifact.accession)) continue;
      applyRecord(artifact, item);
      pending.delete(item.id);
    }
  } catch {
    // Keep the available local records when enrichment fails.
  }
}

export function loadCatalog(): Promise<number> {
  catalogRequest ??= (async () => {
    const pending = new Map(chicagoRecords.map(artifact => [artifact.museumId, artifact]));
    await requestCatalog(asset('museum/catalog.json'), 2500, pending);
    if (pending.size) {
      const ids = [...pending.keys()].join(',');
      const official = `https://api.artic.edu/api/v1/artworks?ids=${ids}&limit=100&fields=${fields}`;
      await requestCatalog(official, 6500, pending);
    }
    return chicagoTotal - pending.size;
  })();
  return catalogRequest;
}

export function museumPhoto(photo: Photo, hires = false) {
  if (photo.url.startsWith('https://www.artic.edu/iiif/2/')) {
    return hires ? photo.url.replace('/843,/', '/1686,/') : photo.url.replace('/843,/', '/400,/');
  }
  return photo.url.startsWith('media/') ? asset(photo.url) : photo.url;
}
