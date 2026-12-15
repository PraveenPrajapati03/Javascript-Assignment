// Q1
// Object destructuring in JavaScript is a feature that allows us to extract properties from an object and store them in separate variables easily.
// Object Destructuring	                    Array Destructuring
// Uses curly braces {}	                    Uses square brackets []
// Extracts values using property names        Extracts values using positions (index)
// Order does not matter	                    Order matters
// Works with objects	                        Works with arrays

// Q2
let car = {
    brand: "Toyota",
    model: "Fortuner",
    year: 2024
};
let { brand, model, year } = car;
console.log(brand); // Toyota
console.log(model); // Fortuner
console.log(year); // 2024

// Q3
let employee = {
    name: "Rohan",
    salary: 35000,
    department: "Sales"
};
let { name, salary, department } = employee;
console.log(name, salary, department);

// Q4
let mobile = {
    brand4:"apple",
    model4:"iphone 18",
    price4:150000,
    color4:"orange"
}
let {brand4,model4,price4,color4} = mobile
console.log(brand4,model4,price4,color4)

// Q5
let person = {
    name5: "Neha",
    age: 22,
    city: "Vadodara",
    profession: "Designer",
    country: "India"
};
let {name5,city} = person
console.log(name5,city)

// Q6
let course = {
    courseName: "Full Stack Development",
    duration: "6 Months",
    fees: 30000,
    mode: "Online"
};
let {fees,courseName,mode} = course
console.log(fees,courseName,mode)

// Q7
const movie = {
    name7: "3 Idiots",
    director: "Rajkumar Hirani",
    rating: 8.4,
    releaseYear: 2009
};
const { name7, director, rating, releaseYear } = movie
console.log(
    `${name7} was directed by ${director}. 
    It has a rating of ${rating} and was released in ${releaseYear}.`
)