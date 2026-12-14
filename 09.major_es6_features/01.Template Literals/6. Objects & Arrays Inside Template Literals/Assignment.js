// Q1
// In JavaScript, we can access object properties and array elements inside ${} using dot notation, bracket notation, and array indexes.

// Q2
let employee = {
    name: "Meera",
    department: "HR"
}
console.log(`Employee: ${employee.name}`)
console.log(`Department: ${employee.department}`)
// Output==>Employee: Meera  Department: HR

// Q3
let colors = ["Red", "Blue", "Green"]
console.log(`First Color: ${colors[0]}`)
console.log(`Last Color: ${colors[colors.length - 1]}`)
// Output==>First Color: Red  Last Color: Green

// Q4
let car = {
    brand: "Toyota",
    model: "Fortuner",
    year: 2024
}
console.log(`My car is a ${car.brand} ${car.model}, manufactured in ${car.year}.`)

// Q5
let cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"]
console.log(`My favourite cities are ${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}.`)

// Q6
let order = {
    customerName: "Rahul",
    product: {
        name: "Laptop",
        price: 50000
    },
    quantity: 2
}
let totalPrice = order.product.price * order.quantity;
let summary = `
========== ORDER SUMMARY ==========

Customer Name: ${order.customerName}
Product Name: ${order.product.name}
Product Price: ₹${order.product.price}
Quantity: ${order.quantity}

Total Price: ₹${totalPrice}

===================================
`
console.log(summary)

// Q7
let students = [
    {
        name: "Rahul",
        branch: "CSE",
        marks: 85
    },
    {
        name: "Ananya",
        branch: "IT",
        marks: 88
    },
    {
        name: "Priya",
        branch: "AI",
        marks: 92
    }
]
let student = students[1]
let message = `
Student Name: ${student.name}
Branch: ${student.branch}
Marks: ${student.marks}
`;
console.log(message)