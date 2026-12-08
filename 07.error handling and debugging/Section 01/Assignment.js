// Q1
console.log("Start");
console.log(studentName);
console.log("End");
// Output==>Start ReferenceError: studentName is not defined

// Q2
// An error is something that stops your code from running correctly or gives a wrong result.
// Every programmer makes mistakes. The important skill is learning how to find, understand, and fix them.

// Q3
console.log("Application started")
console.log(score)
console.log("Application ended")
// Output==>Application started ReferenceError: score is not defined

// Q4
let studentName = "praveen"
console.log(studentname) //n is small that give ReferenceError: studentname is not defined
console.log(studentName)

// Q5
console.log("Application started")
displayResult()
console.log("Application ended")

function displayResult() {
    console.log("Displaying result");
}
console.log("Application started")
displayResult()
console.log("Application ended")