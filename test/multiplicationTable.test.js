import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { multiplicationTable } from '../src/multiplicationTable.js';

describe('multiplicationTable', () => {
  it('includes a blank corner and both headers for a single factor', () => {
    assert.deepEqual([...multiplicationTable([2])], ['|   | 2 |', '| 2 | 4 |']);
  });

  it('sizes each column independently and preserves the supplied order', () => {
    const rows = multiplicationTable([12, 4, 1]);
    assert.equal(rows.next().value, '|    |  12 |  4 |  1 |');
    assert.equal(rows.next().value, '| 12 | 144 | 48 | 12 |');
    assert.equal(rows.next().value, '|  4 |  48 | 16 |  4 |');
    assert.equal(rows.next().value, '|  1 |  12 |  4 |  1 |');
    assert.equal(rows.next().done, true);
  });
});
