// Q1
// Default values in object destructuring allow us to assign a predefined value to a variable if the object's property is missing or its value is undefined.
// JavaScript uses the default value when the property does not exist or its value is undefined.

// Q2
let employee = {
    name: "Kunal"
};
let { name, salary = 25000 } = employee;
console.log(name); // Kunal
console.log(salary); // 25000

// Q3
let user = {
    username: "admin"
};
let { username, role = "Admin" } = user;
console.log(username);
console.log(role);

// Q4
let student = {
    name4:"praveen",
    branch:"CSE"
}
let {name4,branch,semester=3} = student
console.log(name4,branch,semester)

// Q5
let order = {
    product: "Headphones",
    quantity: 2
};
let {product, quantity, deliveryStatus = "Pending"} = order
console.log(product,quantity,deliveryStatus)

// Q6
let user6 = {
    name6: "Aarav",
    city: null
};
let { name6, city = "Ahmedabad", country = "India" } = user6;
console.log(name6); // Aarav
console.log(city); // null
console.log(country); // India
// In JavaScript, a missing property means the property does not exist in an object, whereas a property containing null exists but has an intentionally empty value.

// Q7
let event = {
    eventName: "Annual Tech Fest",
    location: "College Auditorium"
};
let {eventName,location,date = "Not Announced",organizer = "College Committee"} = event;
console.log("Event Name:", eventName);
console.log("Location:", location);
console.log("Date:", date);
console.log("Organizer:", organizer);