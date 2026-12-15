// Q1
// In JavaScript, we can skip elements in array destructuring by leaving an empty space between commas (,).
// This allows us to extract only the values we need and ignore unwanted elements.

// Q2
let numbers = [10, 20, 30, 40, 50]
let [first, , third, , fifth] = numbers
console.log(first) // 10
console.log(third) // 30
console.log(fifth) // 50

// Q3
let fruits = ["Apple", "Mango", "Orange"]
let [first3, , third3] = fruits
console.log(first3)
console.log(third3)

// Q4
let subjects = ["Maths", "Science", "English", "Computer", "Physics"]
let [first4,,,fourth4,] = subjects
console.log(first4,fourth4)

// Q5
let person = ["praveen",18,"male","nagaur","student"]
let [personName,,,city,profession] = person
console.log(personName,city,profession)

// Q6
let details = ["Laptop", 45000, "Dell", 2, "Electronics"];
let [name,,brand,,category] = details
console.log(name,brand,category)

// Q7
const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
const [firstDay, , thirdDay, , fifthDay, , seventhDay] = days
console.log(firstDay)
console.log(thirdDay)
console.log(fifthDay)
console.log(seventhDay)