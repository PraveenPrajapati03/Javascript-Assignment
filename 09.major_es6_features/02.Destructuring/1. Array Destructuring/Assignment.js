// Q1
// Array destructuring is a feature in JavaScript that allows us to extract values from an array and store them in separate variables easily.

// Q2
let employee = ["Riya", 25, "Developer"]
let [name, age, role] = employee
console.log(name) // Riya 
console.log(age) // 25 
console.log(role) // Developer

// Q3
let colors = ["Red", "Green", "Blue"]
let [first, second, third] = colors
console.log(first, second, third)

// Q4
let product = ["pen",10,5]
let [productName,productPrice,productQuantity] = product
console.log(productName,productPrice,productQuantity)

// Q5
let subject = ["python","c","c++","java","javascript"]
let [first5,second5,third5]=subject
console.log(first5,second5,third5)

// Q6
let employee6 = ["Karan", "IT", 25000, "Ahmedabad"]
let [employeeName,,employeeSalary,city] = employee6
console.log(employeeName,employeeSalary,city)

// Q7
let book = ["JavaScript Basics", "John Smith", 499, 2024]
let [title, author, price, year] = book
console.log(`The book "${title}" is written by ${author}. 
Its price is ₹${price} and it was published in ${year}.`)