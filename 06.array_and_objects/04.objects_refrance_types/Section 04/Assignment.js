// Q1
let student = {
    name: "Rahul",
    marks: 80
}
let student2 = student
student.name = "Amit"
student2.marks = 95
console.log(student)

// Q2
var s1 = { name: "Arvind", marks: 78 }
var s2 = s1
s1.name = "Rahul"
s2.marks = 90
console.log(s1)
console.log(s2)

// Q3
let profile = {
    name: "Vikram",
    course: "BCA",
    marks: 75
}
let profile1 = profile
let profile2 = profile
let profile3 = profile
profile1.name = "Amit"
profile2.course = "B.Tech CSE"
profile3.marks = 95
console.log(profile)

// Q4
let car1 = {
    brand: "Toyota",
    color: "Black"
}
let car2 = car1
car2.brand="oddy"
car2 = {
    brand: "BMW",
    color: "White"
}
console.log(car1)
console.log(car2)
// Initially, both variables point to the same object.
// Changing student2.marks = 95 also updates the original object.
// Reassigning a new object to student2 makes it point to a different object.
// student1 still points to the original object.