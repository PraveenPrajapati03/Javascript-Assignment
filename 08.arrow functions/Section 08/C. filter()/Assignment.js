// Q1
const numbers = [10, 15, 20, 25, 30];
const result = numbers.filter(num => num >= 20);
console.log(result);
// Output==>[20,25,30]

// Q2
const numbers1 = [5, 12, 18, 7, 25];
const result1 = numbers1.filter(num => num > 10);
console.log(result1);

// Q3
// - Filters array elements based on a condition.
// - Selects only elements that meet the condition.
// - Does not modify the original array by itself.
// filter() returns a new array containing all elements that satisfy the given condition.
// If no elements satisfy the condition, it returns an empty array [].

// Q4
let nums = [11, 14, 17, 20, 23, 26]
let evennum = nums.filter(num=>num%2==0)
console.log(evennum)

// Q5
const marks = [75, 88, 92, 60, 85, 70];
let topper = marks.filter(mark=>mark>80)
console.log(topper)

// Q6
const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];
let highRat = movies.filter(d=>{
    if (d.rating>=8.5){
        return d.rating
    }
})
console.log(highRat)

// Q7
const cart = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};
const r = cart.items.filter((item) => {
    return item.price * item.quantity > 2000;
});
console.log(r);