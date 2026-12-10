//1. Create an object with a nested address object. Make a shallow copy using Object.assign(). Change the city in the copy and print the original object.

// let person = {
//     name : "Mohit",
//     age : 17,
//     address : {
//         city : "Jaipur",
//         state : "Rajasthan"
//     }
// };
// let newPerson = Object.assign(person);
// newPerson.address.city = "NaN";
// console.log(person);



//2. Create the same nested object. Make a deep copy using JSON.parse(JSON.stringify()). Change the city in the deep copy and print the original.

// let person = {
//     name : "Mohit",
//     age : 17,
//     address : {
//         city : "Jaipur",
//         state : "Rajasthan"
//     }
// };
// personCopy = JSON.parse(JSON.stringify(person));
// person.address.city = "NaN";
// console.log(person);



//3. Create an object containing an array. Make a shallow copy and push a new element into the array through the copy. Check the original.

// let student = {
//     name : "Mohit",
//     marks : [100, 100, 100, 100, 100]
// };
// let studentCopy = Object.assign(student);
// studentCopy.marks.push(100);
// console.log(student);



//4. Create a nested object and make both shallow and deep copies. Modify both copies and compare the effect on the original.

// let obj = {
//     name : "Mohit",
//     age : 17,
//     address : {
//         city : "Jaipur",
//         state : "Rajasthan"
//     }
// };
// let shallowObj = Object.assign(obj);
// let deepObj = JSON.parse(JSON.stringify(obj));
// shallowObj.address.city = "NaN";
// deepObj.address.state = "NaN";
// console.log(obj);



//5. Predict the output:
// var original = { name: "Priya", address: { city: "Surat" } };
// var shallow = Object.assign({}, original);
// shallow.address.city = "Ahmedabad";
// console.log(original.address.city);

// Output:- Ahmedabad



//6. Predict the output:
// var original = { name: "Priya", address: { city: "Surat" } };
// var deep = JSON.parse(JSON.stringify(original));
// deep.address.city = "Rajkot";
// console.log(original.address.city);

// Output:- Surat



//7. What is the difference between Shallow Copy and Deep Copy? When should we prefer a deep copy?

// shallow copy only occurs at top-level whereas, deep copy occur at bottom level too. In shallow copy, if we do some change in nested level, changes will occur in original Object also. In deep copy, if we do some hange in nested level, changes will not occur in original object. We should prefer deep copy when we want to change in nested object but don't want the changes to occur in original object.