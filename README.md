# Prime Tables

A Node.js CLI that prints a multiplication table for the first N primes.

## Run locally

From the repository root, run the following command with Node.js and npm.
Tested with Node.js 24. No external dependencies are required.

```sh
npm start -- 10
```

```text
|    |  2 |  3 |   5 |   7 |  11 |  13 |  17 |  19 |  23 |  29 |
|  2 |  4 |  6 |  10 |  14 |  22 |  26 |  34 |  38 |  46 |  58 |
|  3 |  6 |  9 |  15 |  21 |  33 |  39 |  51 |  57 |  69 |  87 |
|  5 | 10 | 15 |  25 |  35 |  55 |  65 |  85 |  95 | 115 | 145 |
|  7 | 14 | 21 |  35 |  49 |  77 |  91 | 119 | 133 | 161 | 203 |
| 11 | 22 | 33 |  55 |  77 | 121 | 143 | 187 | 209 | 253 | 319 |
| 13 | 26 | 39 |  65 |  91 | 143 | 169 | 221 | 247 | 299 | 377 |
| 17 | 34 | 51 |  85 | 119 | 187 | 221 | 289 | 323 | 391 | 493 |
| 19 | 38 | 57 |  95 | 133 | 209 | 247 | 323 | 361 | 437 | 551 |
| 23 | 46 | 69 | 115 | 161 | 253 | 299 | 391 | 437 | 529 | 667 |
| 29 | 58 | 87 | 145 | 203 | 319 | 377 | 493 | 551 | 667 | 841 |
```

The default algorithm is the Sieve of Eratosthenes. To choose explicitly,
run `npm start -- 10 trial` or `npm start -- 10 sieve`.

Enter a whole number from 1 to 1,000. I capped the CLI at 1,000 because
that already produces one million products and about 11 MB of text.
For a wide table, save the output with `node src/index.js 100 > table.txt`
and open it with line wrapping off.

## Tests

Run `npm test` or `npm run coverage`. Both generators run against the same
known prime sequences. The CLI tests check the exact N = 3 example,
both input limits and invalid arguments.

## Design decisions

Both generators take a count and return the first N primes in ascending order.
The CLI selects one function and passes its result to the same table formatter.

- [Trial division](src/trialDivision.js) checks odd candidates against known
  primes up to the square root. It reuses the output array as its divisor list.
- [The sieve](src/sieve.js) marks multiples of each prime p starting at p².
  Smaller multiples have already been marked. To allocate the array once,
  it uses the [Rosser–Schoenfeld upper bound (3.13)](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-6/issue-1/Approximate-formulas-for-some-functions-of-prime-numbers/10.1215/ijm/1255631807.pdf#page=6)
  of N(ln N + ln ln N) for N ≥ 6. For smaller counts, 11 covers the first five primes.

### Why the sieve is the default

Run `npm run benchmark` to compare prime generation alone. After three
warm-up calls, the script reports the median of nine calls per algorithm
and count. The sieve was faster at every sampled count from 1,000 onwards
on Node.js 24.13.0 with an AMD Ryzen 7 7700X. At 10 and 100, trial division
was faster by less than a hundredth of a millisecond.

![Median prime generation times for six counts from 10 to one million](docs/benchmark.svg)

## What I'm pleased with

I'm particularly pleased that the two prime generators are interchangeable.
Giving them the same interface let me run both against the same expected
results and benchmark them independently to choose a default.

I'm also pleased with how the [table generator](src/multiplicationTable.js)
keeps columns aligned without storing the whole grid. Multiplying each column
header by the largest factor gives its widest product. That lets me calculate
the widths up front and print one row at a time.

I used Node.js's built-in test runner and timing tools, so the whole project
runs without external dependencies.

## With more time

I'd add CSV output so larger tables could be opened in a spreadsheet without
having to scroll through wrapped terminal lines.

I'd also explore more efficient ways to generate and write larger tables,
given that doubling the number of primes quadruples the number of products.

Finally, I'd compare memory usage alongside execution time. The sieve uses
extra memory to mark composite numbers, and I'd like to quantify how much
memory that speed advantage costs as the number of primes grows.
