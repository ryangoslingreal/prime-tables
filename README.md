# Prime Tables

A Node.js command-line tool that prints the first N prime numbers in ascending
order. Choose between trial division and the Sieve of Eratosthenes.

## Run locally

The project uses JavaScript ES modules and has no external dependencies.
Run from the repository root with Node.js and npm (tested with Node.js 24).

```sh
npm start -- 10
npm start -- 10 trial
npm start -- 10 sieve
```

All three commands print the same sequence.

```text
2 3 5 7 11 13 17 19 23 29
```

N is a count, so asking for 10 primes takes us past 10. Supply a positive
integer in decimal digits within JavaScript's safe integer range. The optional
second argument selects the algorithm. Trial division is the default.
Invalid arguments print usage to standard error and set exit code 1.

For just the numbers without npm's script banner, use `node src/index.js 10 sieve`.
Large requests are limited by available memory, array sizes and the length of
the output string.

## Testing

Run the tests with Node's built-in test runner or include a coverage report.

```sh
npm test
npm run coverage
```

Both generators run against the same expected results. The tests cover the
minimum count, the sieve's change of bound at N = 6, the first ten primes,
the perfect square 49 and the 1,000th prime.

The CLI tests run the application as a separate process. They check output
with the default and both explicit algorithm choices, then verify that invalid
arguments produce a usage message on standard error and exit code 1.

## Design decisions

The CLI handles argument validation, algorithm selection and printing. Both
generators accept a validated count and return an array of exactly N consecutive
primes, starting at 2 in ascending order. Passing around a function with the
signature `generatePrimes(n) => number[]` keeps the rest of the application
independent of how the primes were found.

### Trial division

[Trial division](src/primes/trialDivision.js) starts with 2 and checks only odd
candidates. It reuses the primes already found as possible divisors, skipping 2.
Every composite has a prime factor at most equal to its square root, so we can
stop once the divisor squared exceeds the candidate. Equality matters here.
For example, 49 must still be tested against 7.

This approach stops naturally at N primes and uses constant working space
beyond the returned array. As candidates grow, checking them individually
requires more divisibility tests.

### Sieve of Eratosthenes

[The sieve](src/primes/sieve.js) uses a `Uint8Array` with one byte per index
to mark composites. For each unmarked prime p, marking begins at p² because
smaller multiples already have a smaller prime factor. Once p² exceeds the
limit, all composites have been marked. A final scan collects the first N primes.

The sieve needs a numerical limit before it can allocate memory. The prime
number theorem suggests N ln N as a first approximation to the Nth prime,
but that can leave the sieve short. For N = 1,000 it predicts about 6,908,
while the 1,000th prime is 7,919.

For N ≥ 6, [Rosser and Schoenfeld (1962), p. 69, inequality (3.13)](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-6/issue-1/Approximate-formulas-for-some-functions-of-prime-numbers/10.1215/ijm/1255631807.pdf#page=6)
give a proven upper bound, where ln denotes the natural logarithm.

> pₙ < N (ln N + ln ln N)

Rounding up gives a limit of 8,841 for N = 1,000. For smaller counts below
6, a limit of 11 covers the first five primes. This trades some unused space
for a single allocation and avoids repeating the sieve with a larger limit.
For a limit M, the sieve takes O(M log log M) time and O(M) auxiliary space,
where M grows as O(N log N).
