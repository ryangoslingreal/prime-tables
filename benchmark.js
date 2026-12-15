import assert from 'node:assert/strict';
import { cpus } from 'node:os';
import { performance } from 'node:perf_hooks';
import { sieve } from './src/primes/sieve.js';
import { trialDivision } from './src/primes/trialDivision.js';

const counts = [10, 100, 1000, 10_000, 100_000, 1_000_000];

function medianTime(generate, n) {
  // Give V8 a chance to optimise the code before measuring it.
  for (let i = 0; i < 3; i++) {
    generate(n);
  }

  const times = [];
  for (let i = 0; i < 9; i++) {
    const start = performance.now();
    generate(n);
    times.push(performance.now() - start);
  }

  times.sort((a, b) => a - b);
  return times[Math.floor(times.length / 2)];
}

function benchmark(n) {
  const expected = trialDivision(n);
  assert.equal(expected.length, n);
  assert.deepEqual(sieve(n), expected);

  return {
    N: n,
    'Trial (ms)': medianTime(trialDivision, n).toFixed(4),
    'Sieve (ms)': medianTime(sieve, n).toFixed(4),
  };
}

console.log(process.version, cpus()[0].model.trim());
console.table(counts.map(benchmark));
