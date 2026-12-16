// Q1
let arr = ["HTML", "CSS", "JavaScript", "React"]
let [first,...rem] = arr
console.log(first)
console.log(rem)

// Q2
let colors = ["Red", "Green", "Blue", "Yellow", "Purple"]
let [f,s,...r] = colors
console.log(f)
console.log(s)
console.log(r)

// Q3
let names = ["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"];
let [monitor, viceMonitor, ...students] = names;
console.log("Monitor:", monitor);
console.log("Vice Monitor:", viceMonitor);
console.log("Students:", students);
function addStudents(...newNames) {
    students.push(...newNames);
}
addStudents("Rahul", "Rohan", "Karan")
console.log("Updated Students:", students)