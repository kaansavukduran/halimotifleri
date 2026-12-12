export const columns = 8;
export const rows = 8;
export const palette = [
  { name: 'Kökboya kırmızısı', hex: '#a94436' },
  { name: 'Yün beyazı', hex: '#e6ce9a' },
  { name: 'Çivit mavisi', hex: '#2d5064' },
  { name: 'Ceviz kahvesi', hex: '#4f3a2e' },
  { name: 'Hardal sarısı', hex: '#bc862f' },
] as const;

export type Technique = 'symmetric' | 'asymmetric' | 'flat' | 'spanish' | 'jufti';
export type Pattern = readonly (readonly number[])[];
export type Action = { kind: 'place'; column: number; color: number } | { kind: 'weft' } | { kind: 'beat' };

export const techniques: Record<Technique, string> = {
  symmetric: 'Simetrik düğüm',
  asymmetric: 'Asimetrik düğüm',
  flat: 'Düz dokuma',
  spanish: 'İspanyol düğümü',
  jufti: 'Jufti düğümü',
};

export interface State {
  row: number;
  grid: (number | null)[][];
  weft: boolean;
}

export const blank = (): State => ({
  row: 0,
  grid: Array.from({ length: rows }, () => Array<number | null>(columns).fill(null)),
  weft: false,
});

export function transition(state: State, action: Action, technique: Technique, pattern?: Pattern): { state: State; message: string } {
  const limit = pattern?.length ?? rows;
  if (state.row >= limit) return { state, message: 'Dokuma tamamlandı.' };
  const current = state.grid[state.row];
  if (action.kind === 'place') {
    if (state.weft) return { state, message: 'Bu sıraya atkı geçti. Önce sırayı sıkıştır.' };
    if (!Number.isInteger(action.column) || action.column < 0 || action.column >= columns || !Number.isInteger(action.color) || !palette[action.color]) {
      return { state, message: 'Geçerli bir renk ve konum seç.' };
    }
    if (pattern && pattern[state.row][action.column] !== action.color) {
      const expected = palette[pattern[state.row][action.column]].name;
      return { state, message: `Bu konumda ${expected.toLocaleLowerCase('tr')} kullan.` };
    }
    const grid = state.grid.map((row, index) => index === state.row
      ? row.map((color, position) => position === action.column ? action.color : color)
      : row);
    return {
      state: { ...state, grid },
      message: grid[state.row].includes(null) ? (technique === 'flat' ? 'Renkli atkı yerleştirildi.' : 'Düğüm bağlandı.') : 'Sıra doldu. Atkıyı geçir.',
    };
  }
  if (action.kind === 'weft') {
    if (state.weft) return { state, message: 'Atkı hazır. Sırayı sıkıştır.' };
    if (current.includes(null)) return { state, message: 'Atkı geçirmeden önce sıradaki boş konumları doldur.' };
    return { state: { ...state, weft: true }, message: 'Atkı geçti. Sırayı sıkıştır.' };
  }
  if (!state.weft) return { state, message: 'Sırayı sıkıştırmadan önce atkıyı geçir.' };
  const row = state.row + 1;
  return {
    state: { ...state, row, weft: false },
    message: row === limit ? 'Dokuma tamamlandı.' : `${row + 1}. sıraya geçtin.`,
  };
}

export function validState(value: unknown): value is State {
  if (!value || typeof value !== 'object') return false;
  const { row, grid, weft } = value as State;
  return Number.isInteger(row) && row >= 0 && row <= rows && typeof weft === 'boolean'
    && Array.isArray(grid) && grid.length === rows
    && grid.every((line, index) => Array.isArray(line) && line.length === columns
      && [...line].every((color) => color === null || (Number.isInteger(color) && !!palette[color]))
      && (index >= row || !line.includes(null))
      && (index <= row || line.every((color) => color === null)))
    && (!weft || (row < rows && !grid[row].includes(null)));
}
