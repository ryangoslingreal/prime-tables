export function sieve(n) {
  const limit = getUpperBound(n);
  const composite = new Uint8Array(limit + 1);

  for (let p = 2; p * p <= limit; p++) {
    if (composite[p]) continue;

    // Smaller multiples of p have already been marked by smaller primes.
    for (let multiple = p * p; multiple <= limit; multiple += p) {
      composite[multiple] = 1;
    }
  }

  const primes = [];
  for (let candidate = 2; candidate <= limit && primes.length < n; candidate++) {
    if (!composite[candidate]) primes.push(candidate);
  }

  return primes;
}

function getUpperBound(n) {
  if (n < 6) return 11;

  // Rosser and Schoenfeld (1962), Theorem 3, Corollary (3.13):
  // For n >= 6, the nth prime is less than n(ln n + ln ln n).
  const logN = Math.log(n);
  return Math.ceil(n * (logN + Math.log(logN)));
}
