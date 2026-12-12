// Q1
// A multiline string is a string that contains text across multiple lines instead of writing everything on a single line.
// Template literals make it easier to create multiline strings because we can write text on multiple lines directly using backticks (`) without using \n.

// Q2
let message = `
JavaScript
Python
Java
`;
console.log(message);

// JavaScript
// Python
// Java


// Q3
let details = `Name: Riya
Age: 20
Course: B.Tech`;
console.log(details);
// Name: Riya
// Age: 20
// Course: B.Tech

// Q4
let data = `Employee Details
Name: Karan
Department: Development
Salary: 30000`
console.log(data)

// Q5
let menu = `1.Pizza ₹100
2.Burger ₹35
3.Pasta ₹50
4.pav bhaji ₹40`
console.log(menu)

// Q6
let notice = `IMPORTANT NOTICE
----------------
Examination starts from 15 January.
Students must carry their ID cards.
Report 30 minutes before the exam.`
console.log(notice)

// Q7
let customerName = "Rahul"
let customerAddress = "Delhi"
let productName = "Notebook"
let quantity = 3
let price = 50
let totalAmount = quantity * price
let invoice = `========== INVOICE ==========
Customer Name: ${customerName}
Customer Address: ${customerAddress}
Product Name: ${productName}
Quantity: ${quantity}
Price: Rs. ${price}
Total Amount: Rs. ${totalAmount}
=============================`
console.log(invoice)