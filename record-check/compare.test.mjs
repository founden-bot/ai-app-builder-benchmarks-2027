import test from 'node:test';
import assert from 'node:assert/strict';
import { compare } from './compare.mjs';

test('same row count can hide missing and repeated IDs or an extra ID', () => {
  const result = compare('1\n2\n3\n4\n5\n6','1\n2\n4\n4\n5\n7');
  assert.equal(result.matched, false);
  assert.deepEqual(result.groups.map(([, ids]) => ids), [['3','6'],['7'],[],['4 (2 rows)']]);
});
test('a blank side cannot pass', () => {
  for (const pair of [['', ''], ['\r\n', 'x'], ['a', ' ']]) assert.equal(compare(...pair),null);
});
test('IDs are case-sensitive strings including internal spaces and leading zeros', () => {
  assert.equal(compare(' 01 \r\nA B\r\nx\n','x\n01\nA B').matched,true);
  assert.equal(compare('01\nA B\nx','1\nAB\nX').matched,false);
});
test('duplicate inputs on both sides fail, even for identical lists', () => {
  const result = compare('a\na\na','a\na\na');
  assert.equal(result.matched,false);
  assert.deepEqual(result.groups.map(([, ids]) => ids), [[],[],['a (3 rows)'],['a (3 rows)']]);
});
test('counts summary contains only aggregate results', () => {
  const result = compare('order-ABC\norder-ABC\n__proto__','order-XYZ\n<script>');
  assert.doesNotMatch(result.summary.join(' '),/order-|__proto__|<script>/);
});
