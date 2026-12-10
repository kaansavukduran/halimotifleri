import type { Artifact } from './content';

export const catalogFacets = [
  {
    key: 'malzeme', title: 'Malzeme',
    groups: [
      { title: 'Hayvansal lifler', options: [['yun', 'Yün'], ['pashmina', 'Paşmina'], ['ipek', 'İpek'], ['deve-kili', 'Deve kılı']] },
      { title: 'Bitkisel lifler', options: [['pamuk', 'Pamuk'], ['kenevir', 'Kenevir'], ['keten', 'Keten'], ['jut', 'Jüt']] },
      { title: 'Diğer malzemeler', options: [['metal-iplik', 'Metal iplik']] },
    ],
  },
  {
    key: 'teknik', title: 'Teknik',
    groups: [
      { title: 'Düğümlü dokuma', options: [['dugumlu', 'Tüm düğümlü dokumalar'], ['simetrik', 'Simetrik düğüm'], ['asimetrik', 'Asimetrik düğüm'], ['ispanyol', 'İspanyol düğümü'], ['jufti', 'Jufti düğümü']] },
      { title: 'Diğer halı yapıları', options: [['duz', 'Düz dokuma'], ['kadife', 'Kadife'], ['kece', 'Keçe'], ['kancali', 'Kancalı halı']] },
    ],
  },
  {
    key: 'kullanim', title: 'Kullanım ve eser türü',
    groups: [
      { title: 'Kullanım bağlamı', options: [['seccade', 'Seccade'], ['saray', 'Saray halısı'], ['masa', 'Masa halısı'], ['tapinak', 'Tapınak dokuması'], ['ortu', 'Örtü ve battaniye']] },
      { title: 'Eser türü', options: [['kilim', 'Kilim'], ['parca', 'Parça ve fragman']] },
    ],
  },
] as const;

type FacetKey = typeof catalogFacets[number]['key'];

export function classify(record: Artifact): Record<FacetKey, string[]> {
  const medium = record.details?.medium.toLowerCase() || '';
  const titles = [record.title, record.sourceTitle].join(' ').toLowerCase();
  const matches = (text: string, rules: [string, RegExp][]) =>
    rules.filter(([, expression]) => expression.test(text)).map(([id]) => id);

  return {
    malzeme: matches(medium, [
      ['yun', /\b(wool|pashmina)\b|yün/], ['pashmina', /\bpashmina\b|paşmina/],
      ['ipek', /\bsilk\b|ipek/], ['deve-kili', /camel hair|deve kılı/], ['pamuk', /\bcotton\b|pamuk/],
      ['kenevir', /\bhemp\b|kenevir/], ['keten', /\blinen\b|keten/], ['jut', /\bjute\b|jüt/],
      ['metal-iplik', /metal(?:lic)?[- ]+(?:thread|yarn)|(?:gold|silver) fil[ée]/],
    ]),
    teknik: matches(medium, [
      ['dugumlu', /\b(knots?|knotted)\b/],
      ['simetrik', /\bsymmetrical\b|ghiord[ezs]+/],
      ['asimetrik', /\basymmetrical\b|senn[ae]/],
      ['ispanyol', /spanish knot/], ['jufti', /jufti knot/],
      ['duz', /tapestry weave|flat[- ]woven|flatweave|slit tapestry|düz dokuma/],
      ['kadife', /\bvelvet\b/],
      ['kece', /\bfelt\b|keçe/],
    ]).concat(matches(titles, [['kancali', /\bhooked rug\b|kancalı halı/]])),
    kullanim: matches(titles, [
      ['seccade', /prayer (rug|carpet)|seccade/],
      ['saray', /royal (rug|carpet)|saray halısı|kraliyet/],
      ['masa', /table carpet|masa halısı/], ['tapinak', /temple column|tapına[kğ]/],
      ['ortu', /blanket(?! style| üslubunda)|battaniye|örtü/], ['kilim', /kilim/],
      ['parca', /fragment|portion of|parça/],
    ]),
  };
}
