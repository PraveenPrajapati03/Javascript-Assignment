// Q1
let student = {
    name : "praveen",
    age : 17,
    marks : 100
};
console.log(Object.keys(student));

// Q2
let student1 = {
    name : "praveen",
    age : 17,
    marks : 100
};
console.log(Object.values(student1));

// Q3
let student3 = {
    name : "praveen",
    age : 17,
    marks : 100
};
console.log(Object.entries(student3));

// Q4
let obj1 = {
    name : "praveen"
};
let obj2 = {
    age : 17
};
let person = {}
Object.assign(person, obj1, obj2);
console.log(person);

// Q5
var car = {
    brand: "Tata",
    model: "Nexon",
    info: function() {
        console.log(this.brand + " " + this.model);
    }
};
car.info();
// Output==> Tata Nexon

// Q6
var user = { name: "Rohan", age: 22 };
console.log("name" in user);
console.log("city" in user);
// Output==>true
// Output==>false

// Q7
// `this` keyword inside an object method is used to access the value of any key in that object.