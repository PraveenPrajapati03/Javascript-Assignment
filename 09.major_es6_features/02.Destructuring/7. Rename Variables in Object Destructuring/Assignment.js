// Q1
// Variable renaming in object destructuring means extracting an object's property and storing its value in a variable with a different name.
// We use it when we want to give a property a new variable name or avoid naming conflicts.

// Q2
let user = {
    name: "Dhruv",
    age: 24
};
let { name: userName, age: userAge } = user;
console.log(userName); // Dhruv
console.log(userAge); // 24

// Q3
let product = {
    name: "Keyboard",
    price: 1200
};
let { name: productName, price } = product;
console.log(productName);
console.log(price);

// Q4
let customer = {
    name: "Priya",
    city: "Rajkot",
    age: 25
};
let {name:customerName,city:customerCity}=customer
console.log(customerName)
console.log(customerCity)

// Q5
let teacher = {
    name:"jagdish",
    subject:"eco",
    experience:15
}
let {name:teacherName,subject:subjectName,experience:yearsOfExperience} = teacher
console.log(teacherName,subjectName,yearsOfExperience)

// Q6
let laptop = {
    brand: "Lenovo",
    price: 65000,
    processor: "Intel i7",
    ram: "16GB"
};
let {brand:laptopBrand, price:laptopPrice, processor:cpu, ram:memory} = laptop
console.log(laptopBrand,laptopPrice,cpu,memory)

// Q7
const student = {
    name: "Rahul",
    age: 20
};
const teacher7 = {
    name: "Amit",
    subject: "JavaScript"
};
const { name: studentName } = student;
const { name: teacherName7 } = teacher;
console.log("Student Name:", studentName);
console.log("Teacher Name:", teacherName);