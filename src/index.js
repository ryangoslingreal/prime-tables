import { trialDivision } from './trialDivision.js';
import { sieve } from './sieve.js';
import { multiplicationTable } from './multiplicationTable.js';

const MAX_TABLE_SIZE = 1000;
const [input, algorithm = 'sieve', ...extra] = process.argv.slice(2);
const count = Number(input);
const validCount = /^\d+$/.test(input) && count >= 1 && count <= MAX_TABLE_SIZE;

if (!validCount || !['trial', 'sieve'].includes(algorithm) || extra.length) {
  console.error(`Usage: node src/index.js <1-${MAX_TABLE_SIZE}> [trial|sieve]`);
  process.exitCode = 1;
} else {
  const generatePrimes = algorithm === 'sieve' ? sieve : trialDivision;
  const primes = generatePrimes(count);

  for (const row of multiplicationTable(primes)) {
    console.log(row);
  }
}
