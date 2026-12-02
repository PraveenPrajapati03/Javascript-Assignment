// Q1
let score = 85
let newScore = score
newScore = 95
console.log(score)
console.log(newScore)

// Q2
let student = {
    name:"Chetan",
    age:21
}
let temp = student
temp.name="chitrole"
console.log(student)
console.log(temp)

// Q3
let marks = [70, 80, 90]
let copyMarks = marks
copyMarks.push(95)
console.log(marks)
console.log(copyMarks)

// Q4
let city = "Pune"
let newCity = city
newCity = "Mumbai"
console.log(city)
console.log(newCity)

// Q5
var a = 40;
var b = a;
b = 60;
console.log(a);
console.log(b);
// Output==>40 60

// Q6
var obj1 = { name: "Priya" };
var obj2 = obj1;
obj2.name = "Sneha";
console.log(obj1.name);
// Output==>Sneha

// Q7
// Value Datatype (Primitive)
// - Stores the actual value directly.
// - When one variable is assigned to another, the value is copied.
// - Changing one variable does not affect the other.
// let a = 10;
// let b = a;
// b = 20;
// console.log("a =", a);
// console.log("b =", b);

// Reference Datatype (Non-Primitive)
// - Variables hold references to objects in memory.
// - When one variable is assigned to another, both refer to the same object.
// - Changing the object through one variable affects the other.
// let student1 = {
//     name: "Rahul",
//     marks: 85
// };
// let student2 = student1;
// student2.marks = 95;
// console.log("Student 1:", student1);
// console.log("Student 2:", student2);