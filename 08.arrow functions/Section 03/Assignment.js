// Q1
const square = num => {
    console.log(num * num);
};
square(6);
// Output==>36

// Q2
const greet = (name)=> {
    console.log("Hello " + name);
};
greet("Rahul");

// Q3
// Parentheses are optional:
// When an arrow function has exactly one parameter, parentheses can be omitted
// Parentheses are compulsory:
// - When an arrow function has two or more parameters.
// - When it has zero parameters.

// Q4
let print = ()=>{
    console.log("Learning JavaScript is fun!")
}
print()

// Q5
// One with no parameters
let noPara = ()=>{
    console.log("Learning JavaScript is fun!")
}
noPara()
// One with a single parameter (to find the cube of a number)
const cube = num => num * num * num;
console.log(cube(4))
// One with two parameters (to find the product of two numbers)
const multiply = (a, b) => {
    console.log(a * b);
};
multiply(4, 5);