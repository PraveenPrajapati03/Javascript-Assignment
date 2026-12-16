// Q1
// Destructuring in function parameters means extracting properties directly from an object inside a function's parameter list.

// Q2
function display({ name, city }) {
    console.log(`${name} lives in ${city}`);
}
display({
    name: "Ishita",
    city: "Mumbai"
});
// Output==>Ishita lives in Mumbai

// Q3
function showProduct({ name, price }) {
    console.log(name);
    console.log(price);
}
showProduct({name:"Laptop", price:50000});

// Q4
const employee = {
    name: "Rahul",
    department: "Computer Science",
    salary: 50000
}
function showEmployee({ name, department, salary }) {
    console.log("Employee Name:", name);
    console.log("Department:", department);
    console.log("Salary:", salary);
}
showEmployee(employee);

// Q5
const book = {
    title: "JavaScript for Beginners",
    author: "John Smith",
    price: 499
}
function displayBook({ title, author, price }) {
    console.log("Book Title:", title);
    console.log("Author:", author);
    console.log("Price:", price);
}
displayBook(book);

// Q6
function calculateBill({ price, quantity, discount }) {
    const total = price * quantity;
    const finalBill = total - discount;
    console.log("Price:", price);
    console.log("Quantity:", quantity);
    console.log("Discount:", discount);
    console.log("Final Bill Amount:", finalBill);
}
calculateBill({
    price: 500,
    quantity: 3,
    discount: 200
});

// Q7
const student = {
    name: "Rahul",
    branch: "Computer Science",
    address: {
        city: "Ahmedabad",
        state: "Gujarat"
    }
};
function displayStudent({ name, branch, address: { city, state } }) {
    console.log("Student Name:", name);
    console.log("Branch:", branch);
    console.log("City:", city);
    console.log("State:", state);
}
displayStudent(student);