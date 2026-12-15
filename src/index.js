import { trialDivision } from './primes/trialDivision.js';
import { sieve } from './primes/sieve.js';

const [input, algorithm = 'sieve', ...extra] = process.argv.slice(2);
const count = Number(input);
const validCount = /^\d+$/.test(input) && Number.isSafeInteger(count) && count > 0;

if (!validCount || !['trial', 'sieve'].includes(algorithm) || extra.length) {
  console.error('Usage: node src/index.js <positive integer> [trial|sieve]');
  process.exitCode = 1;
} else {
  const generatePrimes = algorithm === 'sieve' ? sieve : trialDivision;
  const primes = generatePrimes(count);
  console.log(primes.join(' '));
}
