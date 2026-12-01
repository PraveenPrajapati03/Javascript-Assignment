// Q1
let num1 = 10
let num2 = num1
num2 = 20
console.log(num1)
console.log(num2)
// The first variable a did not change because primitive values like numbers are copied by value, so changing b does not affect a.

// Q2
let str1 = "pravin"
let str2 = str1
str2 = "praveen"
console.log(str1)
console.log(str2)
// Both variables do not share the same value after reassignment. They contain different string values because strings are primitive data types in JavaScript.

// Q3
let bool1 = true
let bool2 = bool1
bool2 = false
console.log(bool1)
console.log(bool2)
// Primitive values are stored independently, so assigning one variable to another copies the actual value rather than sharing a reference.

// Q4
let a = 10
let b = a 
b = 20
console.log(a)
console.log(b)
// Storing a value: A primitive variable stores its actual value, and assigning it to another variable creates an independent copy.
// Storing a reference: When an object is assigned to another variable, both variables refer to the same object in memory, so changes to that object can be seen through both variables.