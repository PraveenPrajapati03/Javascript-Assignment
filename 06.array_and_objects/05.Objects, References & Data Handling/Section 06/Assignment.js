//1. Create a JavaScript object with name, age, and city. Convert it into a JSON string using JSON.stringify() and print it.

// let person = {
//     name : "Mohit",
//     age : 17,
//     city : "Jaipur"
// };
// person = JSON.stringify(person);
// console.log(person);



//2. Take the JSON string from the previous question and convert it back to an object using JSON.parse(). Print the name.

// person = JSON.parse(person);
// console.log(person);



//3. Create an object, convert it to JSON, and then parse it back. Change one property in the parsed object and print both.

// let person = {
//     name : "Mohit",
//     age : 17,
//     city : "Jaipur"
// };
// person = JSON.stringify(person);
// person1 = JSON.parse(person);
// person1.city = "Nan";
// console.log(person);
// console.log(person1);



//5. Predict the output:
// var student = { name: "Sneha", marks: 91 };
// var str = JSON.stringify(student);
// console.log(str);

// {"name":"Sneha","marks":91}



//6. Predict the output:
// var jsonStr = '{"name":"Ravi","age":23}';
// var obj = JSON.parse(jsonStr);
// console.log(obj.name);

// Ravi



//7. What is the main difference between a JavaScript object and JSON? Why can’t we store functions in JSON?

// JavaScript object is used in running code whereas JSON is used to transfer data between languages.
// JSON is used to store data and not running code, so itcan't store functions.