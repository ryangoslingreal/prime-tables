import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../src/index.js', import.meta.url));

function run(args) {
  return spawnSync(process.execPath, [cli, ...args], {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024, // Allow the full 1,000-prime table.
  });
}

describe('CLI', () => {
  const expected = [
    '|   |  2 |  3 |  5 |',
    '| 2 |  4 |  6 | 10 |',
    '| 3 |  6 |  9 | 15 |',
    '| 5 | 10 | 15 | 25 |',
  ].join('\n');

  for (const args of [['3'], ['3', 'trial'], ['3', 'sieve']]) {
    it(`prints the example table for "${args.join(' ')}"`, () => {
      const { status, stdout, stderr } = run(args);
      assert.equal(status, 0);
      assert.equal(stdout, expected + '\n');
      assert.equal(stderr, '');
    });
  }

  it('accepts the minimum count', () => {
    const { status, stdout } = run(['1']);
    assert.equal(status, 0);
    assert.equal(stdout, '|   | 2 |\n| 2 | 4 |\n');
  });

  it('prints the complete table at the upper limit', () => {
    const { status, stdout, stderr } = run(['1000']);
    assert.equal(status, 0);
    assert.equal(stderr, '');
    const rows = stdout.trimEnd().split('\n');
    assert.equal(rows.length, 1001);
    assert.equal(rows[0].split('|').length - 2, 1001);
    assert.ok(rows.every(row => row.length === rows[0].length));
    assert.ok(rows.at(-1).endsWith(' 62710561 |'));
  });

  const invalidInputs = [
    [], ['1001'], ['0'], ['-1'], ['2.5'], ['abc'], ['1e3'], ['9007199254740992'],
    ['3', 'unknown'], ['3', 'trial', 'extra'],
  ];

  for (const args of invalidInputs) {
    it(`rejects ${args.length ? '"' + args.join(' ') + '"' : 'missing input'}`, () => {
      const { status, stdout, stderr } = run(args);
      assert.equal(status, 1);
      assert.equal(stdout, '');
      assert.match(stderr, /^Usage:/);
    });
  }
});
