const test = require('node:test');
const assert = require('node:assert/strict');
const model = require('../model.js');
test('точное совпадение даёт 100 процентов', () => {
  const first = model.directions[0];
  const ranked = model.rank(first.profile);
  assert.equal(ranked[0].name, first.name);
  assert.equal(ranked[0].score, 100);
});
test('все направления присутствуют и отсортированы', () => {
  const ranked = model.rank([1, 2, 3, 4, 5]);
  assert.equal(ranked.length, model.directions.length);
  assert.ok(ranked.every((r, i) => r.score >= 0 && r.score <= 100 && (!i || ranked[i-1].score >= r.score)));
});
test('неверные значения отклоняются', () => {
  for (const value of [[], [0, 1, 2, 3, 4], [1, 2, 3, 4, 6], [1, 2, 3, 4, 2.5]]) {
    assert.throws(() => model.rank(value), RangeError);
  }
});
