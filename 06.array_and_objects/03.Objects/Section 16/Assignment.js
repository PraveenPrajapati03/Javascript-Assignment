// Q1
let student1 = {
    name : "praveen",
    age : 17
}
let key = "name"
console.log(student1.key)       //Incorrect Way
console.log(student1[key])      //Correct Way

// Q2
let student2 = {
    "full name" : "praveen prajapati",
    age : 17
}
console.log(student2["full name"])

// Q3
// We should not depend on the order of properties in an object because we access properties of an object by their key's and not by their index.

// Q4
let student3 = {                         //Incorrect Code
    name : "praveen",
    age : 17,
    greet : function() {
        return "Hello " + student3.name
    }
}

let student4 = {                          //Correct Code
    name : "praveen",
    age : 17,
    greet : function() {
        return "Hello " + this.name
    }
}



// Q5
// let student5 = {                             //Incorrect Code
//     full name : "praveen prajapati",
//     age : 17
//     greet : function() {
//         return "Hello " + student5.full name
//     }
// }

let student = {                             //Correct Code
    "full name" : "praveen prajapati",
    age : 17,
    greet : function() {
        return "Hello " + student["full name"]
    }
}