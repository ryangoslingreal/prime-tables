import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { sieve } from '../src/primes/sieve.js';
import { trialDivision } from '../src/primes/trialDivision.js';

const firstTen = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

for (const generatePrimes of [trialDivision, sieve]) {
  describe(generatePrimes.name, () => {
    // The sieve switches from a fixed limit to a calculated bound at 6.
    for (const n of [1, 5, 6, 10]) {
      it(`returns the exact prime sequence for N = ${n}`, () => {
        assert.deepEqual(generatePrimes(n), firstTen.slice(0, n));
      });
    }

    it('skips 49 between the primes 47 and 53', () => {
      assert.deepEqual(generatePrimes(16).slice(-2), [47, 53]);
    });

    it('returns the known 100,000th prime for a benchmark-sized input', () => {
      const primes = generatePrimes(100_000);
      assert.equal(primes.length, 100_000);
      assert.equal(primes.at(-1), 1_299_709);
    });

    it('returns 1,000 primes ending at 7,919', () => {
      const primes = generatePrimes(1000);
      assert.equal(primes.length, 1000);
      assert.equal(primes.at(-1), 7919);
    });
  });
}
