// Match names used in museum catalogues without changing the original labels.
export function searchText(value: string) {
  return value.replace(/[-–—/]+/g,' ')
    .replace(/\b(?:oushak|ushak)\b/g,'usak')
    .replace(/\b(?:ghiordes|giordes)\b/g,'gordes')
    .replace(/\bsoumak\b/g,'sumak')
    .replace(/\btabriz\b/g,'tebriz')
    .replace(/\bkashan\b/g,'kasan')
    .replace(/\bprayer (?:rug|carpet)\b/g,'seccade');
}
