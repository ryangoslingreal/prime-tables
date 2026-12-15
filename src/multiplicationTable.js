// For positive integers, the largest factor gives the widest product in each column.
function calculateWidths(numbers) {
  const largest = Math.max(...numbers);
  return [String(largest).length, ...numbers.map(n => String(n * largest).length)];
}

function formatRow(values, widths) {
  const cells = values.map((value, i) => String(value).padStart(widths[i]));
  return `| ${cells.join(' | ')} |`;
}

export function* multiplicationTable(numbers) {
  const widths = calculateWidths(numbers);
  yield formatRow(['', ...numbers], widths);

  for (const factor of numbers) {
    const products = numbers.map(n => factor * n);
    yield formatRow([factor, ...products], widths);
  }
}
