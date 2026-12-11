// Q1
// In JavaScript, ${} is used inside template literals to insert variables or expressions into a string.
// Template literals use backticks (`) instead of single (') or double (") quotes.

// Q2
let firstName = "Rahul";
let city = "Ahmedabad";
console.log(`My name is ${firstName} and I live in ${city}.`);
// Output==>My name is Rahul and I live in Ahmedabad.

// Q3
let product = "Laptop";
let price = 45000;
let message = `The ${product} costs Rs. ${price}`;
console.log(message);

// Q4
let studentName = "praveen"
let collegeName = "Codinggita"
let semester = 1
console.log(`My name is ${studentName}. I study at ${collegeName} College in semester ${semester}.`)

// Q5
let movieName = "3 Idiots";
let actor = "Aamir Khan";
let releaseYear = 2009;
console.log(`The movie ${movieName} stars ${actor} and was released in ${releaseYear}.`);

// Q6
let name = "Amit";
console.log(`Hello ${name}`);//Hello Amit
console.log(`Hello name`);//Hello name

// Q7
let itemName = "notebooks";
let quantity = 3;
let price1 = 50;
let totalAmount = quantity * price1;
console.log(`You purchased ${quantity} ${itemName} at Rs. ${price1} each. Total amount: Rs. ${totalAmount}.`);