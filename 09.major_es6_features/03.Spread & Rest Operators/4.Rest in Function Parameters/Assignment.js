// Q1
function sumAll(...numbers){
    let sum = 0;
    for (let n of numbers) sum += n;
    return sum;
}
console.log(sumAll(10, 20, 30, 40))

// Q2
function showDetails(firstName, ...otherInfo) {
    console.log("First Name:", firstName);
    console.log("Other Information:", otherInfo);
} 
showDetails("Rahul", 20, "Delhi", "India", "Student");

// Q3
function calculateAverage(...marks) {
    if (marks.length === 0) {
        return 0;
    }
    let total = marks.reduce((sum, mark) => sum + mark, 0);
    return total / marks.length;
}
console.log(calculateAverage(80, 90, 70, 100));