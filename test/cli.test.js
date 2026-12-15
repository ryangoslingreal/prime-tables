import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../src/index.js', import.meta.url));

function run(args) {
  return spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
}

describe('CLI', () => {
  for (const args of [['3'], ['3', 'trial'], ['3', 'sieve']]) {
    it(`prints the first three primes for "${args.join(' ')}"`, () => {
      const { status, stdout, stderr } = run(args);
      assert.equal(status, 0);
      assert.equal(stdout, '2 3 5\n');
      assert.equal(stderr, '');
    });
  }

  const invalidInputs = [
    [], ['0'], ['-1'], ['2.5'], ['abc'], ['1e3'], ['9007199254740992'],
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
