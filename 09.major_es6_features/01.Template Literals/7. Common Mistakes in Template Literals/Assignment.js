// Q1
// The backtick symbol (`) is used to create template literals in JavaScript.
// Single quotes (' ') and double quotes (" ") do not support ${} interpolation.
// They treat ${name} as normal text instead of evaluating the variable.

// Q2
let name = "Rohit"
console.log(`Hello name`)
console.log(`Hello ${name}`)
// Output==>Hello name  Hello Rohit

// Q3
let price = 500
console.log(`The price is ${price}`)

// Q4
let courseName = "JavaScript"
console.log(`I am learning ${courseName}.`)

// Q5
let nam = "Sneha"
let age = 21
let message = `My name is ${nam}
I am ${age} years old.`
console.log(message)

// Q6
let a = 40
let b = 60
console.log(`Total: ${a + b}`)

// Q7
let product = "Headphones"
let quantity = 2
let price7 = 1500
let totalAmount = quantity * price7;
let message1 = `
Product: ${product}
Quantity: ${quantity}
Price per item: Rs. ${price7}
Total Amount: Rs. ${totalAmount}
`;
console.log(message1)