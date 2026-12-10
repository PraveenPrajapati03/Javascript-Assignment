// Q1
const greet = (name = "Guest") => {
    console.log("Hello " + name);
};
greet();// Output==>Hello Guest
greet("Arjun");// Output==>Hello Arjun

// Q2
const greet1 = (name = "Guest") =>{
    console.log("Hello " + name);
};
greet1();

// Q3
// We can also provide default values to arrow function parameters.
// If no argument is passed, the default value is used.

// Q4
let welcome = (name = "Student")=>{
    console.log("Welcome",name)
}
welcome()
welcome("praveen")

// Q5
let sum = (a,b=10)=>{
    console.log(a+b)
}
sum(4)
sum(4,5)