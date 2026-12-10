// Q1
const getStudent = () => ({
    name: "Rahul",
    age: 20
});
console.log(getStudent());
// Output==>{ name: 'Rahul', age: 20 } 

// Q2
const getStudent1 = () => ({
    name: "Rahul",
    age: 20
});
console.log(getStudent1());

// Q3
// Without parentheses, JavaScript treats {} as the function body instead of an object to return.
// inside function body is return is necessary

// Q4
let createBook = ()=>({
    title:"Atomic habits",
    auther:"jeams clear"
})
console.log(createBook())

// Q5
let getUser = ()=>({
        id: 101,
        name: "Krishna"
});
console.log(getUser)