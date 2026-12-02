// Q1
let students = {
    name:"praveen",
    course:"cse",
    marks:96
}
let display = students
display.marks=95
console.log(students)
console.log(display)

// Q2
let studentProfile = {
    name: "Rahul",
    course: "B.Tech CSE",
    marks: 85
}
let studentDashboard = studentProfile
let teacherDashboard = studentProfile
studentDashboard.course = "B.Tech CSE (AI)"
teacherDashboard.marks = 95
console.log("Final Student Profile:", studentProfile)
console.log("Student Dashboard:", studentDashboard)
console.log("Teacher Dashboard:", teacherDashboard)

// Q3
let profile = {
    name:"praveen",
    marks:96
}
let fprofile = profile
let sprofile = profile
fprofile.name="sheetal"
sprofile.marks=95
console.log(profile)
console.log(fprofile)
console.log(sprofile)

// Q4
let studentProfile1 = {
    name: "Rahul",
    course: "B.Tech CSE (AI)",
    marks: 80
}
let resultDisplay = studentProfile1
resultDisplay.marks = 95
console.log("Main Student Profile:", studentProfile1)
console.log("Result Display:", resultDisplay)
// Both variables refer to the same object in memory, so updating marks through resultDisplay automatically updates the main studentProfile too.