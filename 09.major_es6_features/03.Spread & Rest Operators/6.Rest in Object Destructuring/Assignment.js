// Q1
let student = { name: "Arjun", age: 19, branch: "CSE" }
let {name,...details} = student
console.log(name)
console.log(details)

// Q2
let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 }
let {title,price,...info} = product
console.log(title)
console.log(price)
console.log(info)

// Q3
let user = { name3: "Krishna", age: 20, city: "Ahmedabad", skills: ["HTML", "CSS", "JS"], college: "CodingGita" }
let { name3, skills, ...profile } = user;
console.log("Name:", name3);
console.log("Skills:", skills);
console.log("Profile:", profile);
function addSkills(...newSkills) {
    return [...skills, ...newSkills];
}
let updatedSkills = addSkills("React", "Node.js", "MongoDB");
console.log("Updated Skills:", updatedSkills);