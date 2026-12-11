import type { Artifact } from './content';

export function chronologyYear(record: Artifact) {
  return record.details?.start ?? record.details?.end ?? record.details?.sortYear ?? null;
}

export function compareByDate(left: Artifact, right: Artifact) {
  const a = chronologyYear(left);
  const b = chronologyYear(right);
  if (a === null || b === null) return Number(a === null) - Number(b === null);
  return a - b || (left.details?.end ?? a) - (right.details?.end ?? b);
}

export function overlapsPeriod(record: Artifact, period: { start: number; end: number }) {
  const year = chronologyYear(record);
  const start = record.details?.start ?? year;
  const end = record.details?.end ?? year;
  return start !== null && end !== null && start <= period.end && end >= period.start;
}
