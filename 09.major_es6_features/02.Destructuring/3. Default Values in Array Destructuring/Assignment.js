// Q1
// Default values in JavaScript array destructuring are values assigned to variables when the corresponding array element is undefined or missing.
// They are used to prevent variables from having an undefined value when no value is available in the array.

// Q2
let employee = ["Amit"]
let [name, department = "IT"] = employee
console.log(name)
console.log(department)
// Output==>Amit  IT

// Q3
let product = ["Mobile"]
let [name3, price = 15000] = product
console.log(name3)
console.log(price)

// Q4
let person = ["praveen"]
let [name4,age=20,city="surat"]=person
console.log(name4,age,city)

// Q5
let laptop = ["HP", 55000]
let [brand, price5, RAM="8GB", storage="512GB"] = laptop
console.log(brand,price5,RAM,storage)

// Q6
let data = ["JavaScript", undefined, null]
let [language, version = "ES6", category = "Programming"] = data
console.log(language)
console.log(version)
console.log(category)
// In JavaScript, a default value in array destructuring is used only when the corresponding array element is undefined or missing.
// If an element already has a value, JavaScript uses that value instead of the default value

// Q7
let student = ["Rahul", 85]
let [name7, marks, grade = "Not Assigned"] = student
console.log("Student Name:", name7)
console.log("Marks:", marks)
console.log("Grade:", grade)