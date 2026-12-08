// Q1
let user = {
    name : "Meera"
};
user.name = "Ananya";
console.log(user);

// Q2
let colors = ["Red", "Blue"];
colors.push("Green");
console.log(colors);

// Q3
let student = {
    name : "praveen",
    marks : 100
};
Object.freeze(student);
student.marks = "NaN";
student["city"] = "Jaipur";
console.log(student);

// Q4
let numbers = [10, 20, 30];
Object.freeze(numbers);
numbers.push(40);
numbers[0] = 1;
console.log(numbers);

// Q5
var str = "Hello";
str[0] = "h";
console.log(str);
// Output==>Hello

// Q6
var book = { title: "JS" };
Object.freeze(book);
book.title = "JavaScript";
book.pages = 300;
console.log(book);
// Output==>{title : "JS"}

// Q7
// mutable data means it can be updated later whereas immutable data means we can't update it later.