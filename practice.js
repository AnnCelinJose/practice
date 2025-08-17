for (let i = 1; i <= 10; i++) {
  console.log(i);
}


function getSum(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log(getSum([1, 2, 3, 4, 5]));


function findLargest(arr) {
  return Math.max(...arr);
}
console.log(findLargest([10, 20, 5, 99, 45])); 

function checkEvenOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log(checkEvenOdd(7)); 


function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("hello")); 

const a = [1, 2];
const b = [3, 4];
const merged = [...a, ...b];
console.log(merged); 

const numbers = [1, 2, 3, 4, 5, 6];
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens); 


const name = "Alice";
const msg = `Hello ${name}, welcome!`;
console.log(msg); 


const greet = (name) => `Hello, ${name}`;
console.log(greet("Bob")); 