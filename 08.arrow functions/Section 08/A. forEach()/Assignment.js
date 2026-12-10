// Q1
const numbers = [10, 20, 30, 40];
numbers.forEach(num => {
    console.log(num);
});
// Output==>10 20 30 40

// Q2
const numbers1 = [5, 10, 15];
numbers1.forEach(num=>{
    console.log(num * 2);
});

// Q3
// - Iterate through array elements.
// - Perform an action on each element.
// - Print or display array values.
// - Execute calculations or other operations.
// No! The forEach() method does not return a new array. It always returns undefined.

// Q4
const fruits = ["Apple", "Banana", "Mango"];
fruits.forEach(fruit=>{
    console.log(fruit)
})

// Q5
let arr = [2, 4, 6, 8]
arr.forEach(num=>{
    console.log(num**2)
})

// Q6
const students = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];
students.forEach((d)=>{
    console.log(`${d.name} scored ${d.marks} marks`)
})

// Q7
const cart = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 }
    ]
};
cart.items.forEach((item) => {
    const totalPrice = item.price * item.quantity;
    console.log(`${item.product}: ₹${totalPrice}`);
});