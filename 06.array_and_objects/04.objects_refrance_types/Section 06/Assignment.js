// Q1
var a = [10, 20, 30]
var b = a
b.push(40)
console.log(a)
console.log(b)
// Arrays in JavaScript are reference types, so both variables point to the same array in memory and changes made through one variable are reflected in the other.

// Q2
let fruits = ["Apple", "Banana", "Mango"]
let secondArray = fruits
secondArray[0] = "Orange"
console.log("Original Array:", fruits)
console.log("Second Array:", secondArray)
// Both variables refer to the same array in memory, so changing index 0 through secondArray also changes the original fruits array.

// Q3
let numbers = [10, 20, 30]
let sArray = numbers
numbers.push(40)
sArray.pop()
console.log("Original Array:", numbers)
console.log("S Array:", sArray)
// Only one array exists in memory because both variables point to the same array.

// Q4
let fruits1 = ["Apple", "Banana", "Mango"]
let secondArray1 = fruits1
fruits1[0] = "Orange"
secondArray1.push("Grapes")
console.log("Final Array:", fruits1)