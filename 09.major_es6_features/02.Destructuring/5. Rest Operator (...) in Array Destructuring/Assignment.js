// Q1
// The rest operator (...) in JavaScript is used to collect the remaining elements of an array into a new array.
// We use ... to store multiple remaining values in a single variable.

// Q2
let numbers = [5, 10, 15, 20, 25];
let [first, second, ...remaining] = numbers;
console.log(first);
console.log(second);
console.log(remaining);
// Output==>5  10  [ 15, 20, 25 ]

// Q3
let subjects = ["Maths", "English", "Science", "Computer"];
let [first3,...remaining3] = subjects;
console.log(first3);
console.log(remaining3);

// Q4
let cities = ["jaipur","jodhpur","udaipur","bikaner","nagaur","sikar"]
let [first4, second4, ...remaining4] = cities
console.log(first4);
console.log(second4);
console.log(remaining4);

// Q5
let marks = [85, 90, 78, 92, 88, 95];
let [first5,...remaining5] = marks
console.log(first5,remaining5)

// Q6
let students = ["praveen","jangu","ashok","akhil","aadi","shivam","prakash","bhavesh"]
let [first6,second6,third6,...remaining6] = students
console.log(first6)
console.log(second6)
console.log(third6)
console.log(remaining6)

// Q7
let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
let [mainProduct,secondaryProduct,...otherProducts] = products
console.log(mainProduct)
console.log(secondaryProduct)
console.log(otherProducts)