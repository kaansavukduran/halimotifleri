import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blank, columns, rows, transition, validState } from '../src/model.ts';

test('a guided row requires the right colors, then weft, then beating', () => {
  const pattern = [Array<number>(columns).fill(2)];
  const start = blank();
  assert.equal(transition(start, { kind: 'beat' }, 'symmetric', pattern).state, start);
  assert.equal(transition(start, { kind: 'place', column: 0, color: 1 }, 'symmetric', pattern).state, start);
  let state = start;
  for (let column = 0; column < columns; column++) {
    state = transition(state, { kind: 'place', column, color: 2 }, 'symmetric', pattern).state;
  }
  assert.equal(start.grid[0][0], null);
  assert.equal(transition(state, { kind: 'beat' }, 'symmetric', pattern).state, state);
  state = transition(state, { kind: 'weft' }, 'symmetric', pattern).state;
  assert.ok(state.weft);
  assert.equal(transition(state, { kind: 'place', column: 1, color: 2 }, 'symmetric', pattern).state, state);
  state = transition(state, { kind: 'beat' }, 'symmetric', pattern).state;
  assert.equal(state.row, 1);
  assert.equal(state.weft, false);
  assert.equal(transition(state, { kind: 'weft' }, 'symmetric', pattern).state, state);
  assert.ok(validState(state));
});

test('older or corrupt saved data cannot claim completed rows', () => {
  assert.ok(validState(blank()));
  assert.equal(validState({ ...blank(), row: 2 }), false);
  assert.equal(validState({ ...blank(), row: rows + 1 }), false);
  assert.equal(validState({ ...blank(), weft: true }), false);
  assert.equal(validState({ ...blank(), grid: [[701]] }), false);
});
