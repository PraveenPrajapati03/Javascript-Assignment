// Q1
let student1 = {
    name:"praveen",
    marks:85
}
let student2 = student1
student2.marks=95
console.log(student1)
console.log(student2)
// No new object was created because both student1 and student2 refer to the same object in memory,
// so changing marks through student2 also changes the object accessed by student1.

// Q2
let mobile = {
    brand: "Samsung",
    price: 20000
}
let phone = mobile
phone.price = 25000
console.log(mobile)
console.log(phone)
// Only one object exists in memory because both mobile and phone refer to the same object.
// No new object is created by simple assignment (=).

// Q3
let car1 = {
    brand: "Toyota",
    color: "Black"
}
let car2 = car1
car2 = {
    brand: "BMW",
    color: "White"
}
console.log(car1)
console.log(car2)
// Initially, both variables point to the same object. 
// After assigning a new object to car2, it points to a different object, while car still refers to the original object.

// Q4
let a = 10
let b = a
b = 20
console.log(a)
console.log(b)
// Number: The assignment operator (=) copies the actual value.
let profile1 = {
    name:"praveen",
    age:18,
    city:"nagaur"
}
let profile2 = profile1
profile2.age=17
console.log(profile1)
console.log(profile2)
// Object: The assignment operator (=) copies the reference to the object, not the actual object.