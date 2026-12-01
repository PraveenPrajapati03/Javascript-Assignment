// Q1
let student1 = {
    name:"praveen",
    age:18
}
let student2 = student1
console.log(student1)
console.log(student2)
// Both student1 and student2 hold a reference to the same object in memory, not two separate objects. 
// Changes made through either variable will affect the same object.

// Q2
// Create an object
let employee = {
    name: "Amit",
    age: 25,
    city: "Ahmedabad"
}
let person1 = employee
let person2 = employee
person2.age = 26
console.log(employee)
// All three variables (employee, person1, and person2) point to the same object in memory. 
// Therefore, changing a property using person2 also updates the object accessed through employee.

// Q3
let student = { 
    name: "Vikram", 
    age: 19 
}
let temp = student
// student stores a reference to the object in memory.
// temp = student copies the reference, not the actual object.
// Both variables point to the same object in heap memory.
// If we change the object using temp, the change will also be visible through student.

// Q4
// Create an object
let car = {
    brand: "Toyota",
    color: "Black",
    price: 1500000
}
let car1 = car
let car2 = car
let car3 = car
car1.brand = "BMW"
car2.color = "White"
car3.price = 2500000
console.log(car)