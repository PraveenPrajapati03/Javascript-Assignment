// Q1
let students = [
    {name : "sehiuhse", age : 27},
    {name : "baufb", age : 27},
    {name : "aiuhf", age : 18}
]
console.log(students[0].name)

// Q2
let student = [
    {name : "sehiuhse", age : 27, marks : [83, 28, 36]},
    {name : "baufb", age : 27, marks : [28, 63, 27]},
    {name : "aiuhf", age : 18, marks : [26, 73, 27]}
]
for (let i = 0; i < student.length; i++) {
    console.log(student[i].name)
    console.log(student[i].marks)
}

// Q3
let products = [
    {name : "kseuh", price : 271392},
    {name : "useidj", price : 3276},
    {name : "vbkdsks", price : 23652}
]
for (let i = 0; i < products.length; i++) {
    console.log(products[i].name)
}

//Q4
let students1 = [
    {name : "sehiuhse", age : 27, marks : 38},
    {name : "baufb", age : 27, marks : 58},
    {name : "aiuhf", age : 18, marks : 82}
]
let maximumMarks = -Infinity;
let maximumMarksStudent = "";
for (let i = 0; i < students1.length; i++) {
    if (students1[i].marks > maximumMarks) {
        maximumMarks = students1[i].marks
        maximumMarksStudent = students1[i].name
    }
}
console.log(maximumMarksStudent)

// Q5
let students2 = [
    {name : "sehiuhse", age : 27, marks : [83, 28, 36]},
    {name : "baufb", age : 27, marks : [28, 63, 27]},
    {name : "aiuhf", age : 18, marks : [26, 73, 27]},
    {name : "aiuhf", age : 18, marks : [26, 83, 36]},
    {name : "aiuhf", age : 18, marks : [93, 8, 65]}
]
for (let i = 0; i , i < students2.length; i++) {
    let averageMarks = 0
    for (let j = 0; j < students2[i].marks.length; j++) {
        averageMarks += students2[i].marks[j];
    }
    console.log(averageMarks / 3)
}