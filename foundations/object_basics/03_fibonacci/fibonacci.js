function fibonacci(n) {
  if (typeof n !== "number" || Number.isNaN(n) || n <= 1) return "OOPS";

  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}
// Do not edit below this line
module.exports = fibonacci;
