// Q1
let student1 = {
    name : "praveen",
    age : 17
}
console.log("age" in student1)

// Q2
let student2 = {
    name : "praveen",
    age : 17,
    course : "B.Tech"
}
console.log(Object.keys(student2))

// Q3
let student3 = {
    name : "praveen",
    age : 17,
    course : "B.Tech"
}
console.log(Object.values(student3))
console.log(Object.entries(student3))

// Q4
let student4 = {
    name : "praveen",
    age : 17
}
if (student4.name) {
    console.log("Found")
} else {
    console.log("Not found")
}

// Q5
let student5 = {
    name : "praveen",
    age : 17,
    course : "B.Tech"
}
console.log(Object.keys(student5).length)