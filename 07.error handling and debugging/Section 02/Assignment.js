// Q1
let a = 10
let b = 20
let average = a + b / 2
console.log(average)
// Output==>20

// Q2
// Syntax Error
// A Syntax Error happens when you write code with incorrect structure (like grammar mistakes in English).
// JavaScript cannot even start running the code.
// console.log("Hello"     // Missing closing )
// var x = ;               // Missing value
// if (true {              // Missing closing )

// Runtime Error
// A Runtime Error happens when the code is written correctly but fails while the program is running.
// 1. ReferenceError (variable or function does not exist)
// console.log(b);                 // b is not defined
// sayHello();                     // sayHello is not defined
// 2. TypeError (wrong data type or invalid action)
// let user = null;
// console.log(user.name);         // Cannot read property of null
// let num = 10;
// num();                          // num is not a function
// 3. RangeError (number is out of allowed range)
// let num = 1;
// console.log(num.toFixed(200));  // Too many digits
// function recurse() {
//   recurse();                    // Infinite recursion
// }
// recurse();

// Logical Error
// A Logical Error happens when the code runs without any error message, but gives the wrong result because of a mistake in logic.
// let a = 10;
// let b = 20;
// let average = a + b / 2; 

// Q3
