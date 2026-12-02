// Q1
var s1 = { name: "Harsh", marks: 88 }
var s2 = {}
s2.name = s1.name
s2.marks = s1.marks
s2.marks = 95
console.log(s1.marks)
console.log(s2.marks)
// Both objects are independent and occupy separate memory locations, so changes in one object do not affect the other.

// Q2
let student1 = {
    name: "Rahul",
    course: "B.Tech CSE",
    marks: 85
}
let student2 = Object.assign({}, student1)
student2.name = "Amit"
student2.marks = 95
console.log("Original Object:", student1)
console.log("Copied Object:", student2)

// Q3
let student = {
    name: "Rahul",
    course: "B.Tech CSE",
    marks: 85
}
let referenceCopy = student
referenceCopy.marks = 95
console.log("After Reference Copy:")
console.log("Original Object:", student)
console.log("Reference Copy:", referenceCopy)
let manualCopy = {
    name: student.name,
    course: student.course,
    marks: student.marks
}
manualCopy.name = "Amit"
manualCopy.marks = 90
console.log("After Manual Copy:")
console.log("Original Object:", student)
console.log("Manual Copy:", manualCopy)

// Q4
function copyObject(obj) {
    let newObject = {
        name: obj.name,
        course: obj.course,
        marks: obj.marks
    };

    return newObject;
}
let student3 = {
    name: "Rahul",
    course: "B.Tech CSE (AI)",
    marks: 85
}
let student4 = copyObject(student3)
student4.marks = 95
student4.name = "Amit"
console.log("Original Object:", student3)
console.log("Copied Object:", student4)