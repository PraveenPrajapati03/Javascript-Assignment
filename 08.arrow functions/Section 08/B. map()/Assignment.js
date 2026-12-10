// Q1
const numbers = [1, 2, 3, 4];
const squares = numbers.map(num => num * num);
console.log(squares);
// Output==>[1,4,9,16]

// Q2
const numbers1 = [10, 20, 30];
const result = numbers1.map(num => {
    return num + 5;
});
console.log(result);

// Q3
// - Use map() when you want to transform elements and create a new array.
// - Use forEach() when you want to perform an action on every element without needing a returned array.

// Q4
let arr = [5, 10, 15, 20]
let newArray = arr.map(num=>{
    return num+10
})
console.log(newArray)

// Q5
let student =  ["rahul", "krishna", "arjun"]
let newStudent = student.map(nam=>{
    return nam.toUpperCase()
})
console.log(newStudent)

// Q6
const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];
let movieTitle = movies.map(m=>{
    return m.title.toUpperCase()
})
console.log(movieTitle)

// Q7
const students1 = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
]
const updatedStudents = students1.map((student) => {
    return {
        name: student.name,
        updatedMarks: student.marks + 5
    };
});
console.log(updatedStudents);