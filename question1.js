var sum_to_n_a = function (n) {
  let sum = 0;
  for (var i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

var sum_to_n_b = function (n) {
  return Array(n)
    .fill(0)
    .map((_, i) => i + 1)
    .reduce((a, b) => a + b);
};

var sum_to_n_c = function (n) {
  return (n * (n + 1)) / 2;
};

console.log(sum_to_n_a(4));
console.log(sum_to_n_b(4));
console.log(sum_to_n_c(4));
