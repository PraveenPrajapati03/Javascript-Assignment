// Q1
let student = { name: "Arjun", age: 19 }
let newStudent = {...student}
console.log(newStudent)

// Q2
let personal = { name: "Krishna", city: "Ahmedabad" }
let academic = { branch: "CSE", year: 2 }
let studentData = {...personal,...academic}
console.log(studentData)

// Q3
let user = { name: "Jenil", age: 20, city: "Surat" }
let newUser = {...user,age:21,college: "CodingGita"}
console.log(newUser)