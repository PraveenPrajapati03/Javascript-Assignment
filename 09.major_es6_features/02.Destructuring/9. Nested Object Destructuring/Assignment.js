// Q1
// Nested object destructuring in JavaScript means extracting properties from an object that contains another object inside it.
// We use it to access nested properties directly without repeatedly writing the object name.

// Q2
let employee = {
    name: "Mehul",
    address: {
        city: "Surat",
        state: "Gujarat"
    }
};
let { address: { city, state } } = employee;
console.log(city); // Surat
console.log(state); // Gujarat

// Q3
let company = {
    name: "Tech Solutions",
    location: {
        city3: "Pune",
        country: "India"
    }
};
let { location:{city3} } = company;
console.log(city3);

// Q4
let employee4 = {
    name: "Ravi",
    address: {
        street4: "MG Road",
        city4: "Ahmedabad"
    }
};
let {address:{street4,city4}} = employee4
console.log(street4,city4)

// Q5
let school = {
    schoolName:"JNV",
    principal:{
        name5:"mohan",
        experience:3
    },
    location:{
        city5:"jalore",
        state5:"rajasthan"
    }
}
let {principal:{name5},location:{city5}} = school
console.log(name5)
console.log(city5)

// Q6
let product = {
    name6: "Smart TV",
    specifications: {
        screen: "55 inches",
        resolution: "4K",
        connectivity: {
            wifi: true,
            bluetooth: true
        }
    }
};
let {name6,specifications:{screen,resolution,connectivity:{wifi,bluetooth}}} = product
console.log(name6,screen,resolution,wifi,bluetooth)

// Q7
const college = {
    collegeName: "Coding Gita",
    department: {
        departmentName: "Computer Science & Engineering",
        hod: "Dr. Rahul Sharma"
    },
    contact: {
        email: "info@codinggita.com",
        phone: "9876543210"
    }
}
const {collegeName,department: { departmentName, hod },contact: { email, phone }} = college;
console.log("College Name:", collegeName);
console.log("Department Name:", departmentName);
console.log("HOD:", hod);
console.log("Email:", email);
console.log("Phone:", phone);