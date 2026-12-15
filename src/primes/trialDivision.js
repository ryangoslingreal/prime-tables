export function trialDivision(n) {
  const primes = [2];

  for (let candidate = 3; primes.length < n; candidate += 2) {
    if (isPrime(candidate, primes)) {
      primes.push(candidate);
    }
  }

  return primes;
}

function isPrime(candidate, primes) {
  // Odd candidates cannot be divisible by 2, so skip the first prime.
  for (let i = 1; i < primes.length; i++) {
    const divisor = primes[i];

    // A composite number has a prime factor at or below its square root.
    if (divisor * divisor > candidate) break;
    if (candidate % divisor === 0) return false;
  }

  return true;
}
