// Q1
const multiply = (a, b) => {
    return a * b;
};
console.log(multiply(7, 8));
// Output==>56

// Q2
const divide = (a, b) => {
    return a / b;
};
console.log(divide(20, 5));

// Q3
// The return keyword is used to send a value back from a function when it is called.
// If we forget to write return inside {}, the function returns undefined.
// Using an implicit return (without curly braces):
// If we use an arrow function without curly braces, the value is returned automatically.

// Q4
const square = num => {
    console.log(num * num);
};
square(6);

// Q5
const checkResult = marks => {
    if (marks >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
};
console.log(checkResult(75)); 
console.log(checkResult(30));