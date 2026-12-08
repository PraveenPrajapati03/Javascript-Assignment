// Q1
function updateNumber(x) {
    x = 100;
}
var num = 40
updateNumber(num)
console.log(num)

// Q2
function updateStudent(student){
    student.marks = 95
}
let s = {
    name:"praveen",
    marks:96
}
updateStudent(s)
console.log(s.marks)

// Q3
function adding(array){
    array.push("JavaScript")
}
let arr = ["python","css","html"]
adding(arr)
console.log(arr)

// Q4
function objChanger(obj) {
    obj = {
        name : "NaN",
        age : "NaN"
    }
    return obj
};
let student = {
    name : "Mohit",
    marks : 100
};
objChanger(student);
console.log(student)

// Q5
function change(x) {
    x = 200;
}
var num = 50;
change(num);
console.log(num);
// Output==>50

// Q6
function update(obj) {
    obj.city = "Delhi";
}
var person = { city: "Jaipur" };
update(person);
console.log(person.city);
// Output==>Delhi

// Q7
// We say that JavaScript has only "Call by Value" even when working with objects because, for objects, value of reference is copied. This is called Call by Sharing.