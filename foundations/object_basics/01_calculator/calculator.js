const add = function(a, b) {
	return a + b;
};

const subtract = function(a, b) {
	return a - b;
};

const sum = function(nums) {
  if (nums.length < 1)
    return 0;
	return nums.reduce((prev, num) => prev + num);
};

const multiply = function(nums) {
	return nums.reduce((prev = 1, num) => prev * num);
};

const power = function(base, exp) {
	return Math.pow(base, exp);
};

// const factorial = function(num) {
//   if (num == 0)
//     return 1;
// 	let parts = Array.from({ length: num }, (_, i) => num - i);
//   return parts.reduce((prev = 1, n) => n * prev);
// };

const factorial = function (n) {
  let product = 1;
  for (let i = n; i > 0; i--) {
    product *= i;
  }
  return product;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
