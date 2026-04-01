const _ = require("lodash");

console.log("Node.js tutorial project is running!");

const numbers = [1, 2, 3, 4, 5];
const doubled = _.map(numbers, (n) => n * 2);

console.log("Doubled numbers:", doubled);
