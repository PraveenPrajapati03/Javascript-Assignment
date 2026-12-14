// Q1
// A ternary operator is a short way to write an if-else condition in JavaScript.
// We can use a ternary operator inside ${} in template literals to display different values depending on a condition.
let age = 20
let message = `You are ${age >= 18 ? "Adult" : "Minor"}`
console.log(message)

// Q2
let age2 = 17
console.log(`Entry: ${age2 >= 18 ? "Allowed" : "Not Allowed"}`)
// Output==>Entry: Not Allowed

// Q3
let temperature = 38
let message3 = `Weather: ${
    temperature > 40 ? "Very Hot" :
    temperature >= 30 ? "Hot" : "Pleasant"
}`
console.log(message3)
// Output==>Hot

// Q4
let balance = 500
console.log(`${balance>=500 ? "Sufficient Balance":"Low Balance"}`)

// Q5
let attendance = 75
console.log(`${attendance>=75 ? "Eligible for Exam":"Not Eligible"}`)

// Q6
let number = 1
console.log(`${number>0 ? "positive": number<0 ? "negative":"zero"}`)

// Q7
let studentName = "praveen"
let marks = 94
console.log(`${marks>=90 ? "Excellent": marks>=75 ? "Very Good":marks>=50 ? "Pass":"Fail"}`)