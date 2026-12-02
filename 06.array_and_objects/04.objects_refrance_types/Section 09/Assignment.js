// Q1
var a = [10, 20, 30, 40, 50];
// var b = a;
// b[2] = 100;
// console.log(a);       // Common Mistake

var b = []
for (let i of a) {
    b.push(i)
};
b[1] = 500;
console.log(a);       // Correct Method


// Q2
let arr1 = [10, 20, 30, 40, 50];
// let arr2 = arr1;            // Common Mistake

var b = []
for (let i of a) {
    b.push(i)
};
b[1] = 500;
console.log(a);       // Correct Method


// Q3
let object1 = {
    name : "praveen",
    age : 17
};
let object2 = {
    name : "praveen",
    age : 17
};
console.log(object1 === object2);
//strict comparison return false because the two object, even if having the same properties are stored in different memories.


// Q4
function objectChanger(object) {
    object.name = "NA"
};
let student = {
    name : "praveen",
    age : 17
};
objectChanger(student);
console.log(student);
// The original object shows the change even though it was not returned from the function because object is a reference type and store only the reference of the data.