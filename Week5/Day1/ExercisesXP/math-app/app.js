// Require the lodash package and the custom math module
const _ = require("lodash");
const { add, multiply } = require("./math.js");

// Functions from the custom math module
console.log("add(5, 3) = " + add(5, 3));
console.log("multiply(4, 6) = " + multiply(4, 6));

// Utility functions from the lodash package
const numbers = [10, 20, 30, 40];

console.log("Sum of the array: " + _.sum(numbers));
console.log("Average of the array: " + _.mean(numbers));
console.log("Biggest number: " + _.max(numbers));

// Using both together
const total = add(_.sum(numbers), multiply(2, 5));
console.log("Sum of the array + (2 * 5) = " + total);