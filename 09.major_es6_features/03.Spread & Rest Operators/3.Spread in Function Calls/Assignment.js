// Q1
function multiply(a, b, c){
    return a*b*c
}
let nums = [2, 4, 5]
console.log(multiply(...nums))

// Q2
let arr = [78, 92, 65, 88, 95]
console.log(Math.max(...arr))

// Q3
function introduce(name, age, city) {
    console.log(`My name is ${name}, I am ${age} years old, and I live in ${city}.`);
}
let person = ["Rahul", 20, "Delhi"];
introduce(...person);