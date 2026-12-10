// Q1
const fruits = ["Apple", "Banana", "Mango", "Apple", "Orange"];
const result = fruits.reduce((acc, fruit) => {
    return acc + fruit + " ";
}, "");
console.log(result);
// Output==>Apple Banana Mango Apple Orange

// Q2
const numbers = [5, 10, 15, 20];
const total = numbers.reduce((sum, num) => {
    return sum + num;
}, 0);
console.log(total);

// Q3
// The reduce() method in JavaScript is used to process all elements of an array and combine them into a single value.
// - Calculates the sum of array elements.
// - Finds the total price of products.
// - Combines array elements into one value.
// - Groups or accumulates data.
// reduce() returns a single accumulated value.
// The returned value can be a number, string, object, array, or another data type.

// Q4
let str = "CodingGita";
let arrStr = str.split("")
let counting = arrStr.reduce((a,c)=>{
    if (a[c] == undefined){
        a[c]=1
    }else{
        a[c]+=1
    }
    return a
},{})
console.log(counting)

// Q5
let arr = [2, 3, 4, 5]
let productArr = arr.reduce((a,c)=>{
    return a*c
},1)
console.log(productArr)

// Q6
const cart = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};
let totalCost = cart.items.reduce((a,c)=>{
    return a+c.price*c.quantity
},0)
console.log(totalCost)

// Q7
const data = {
    movies: [
        { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
        { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
        { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
        { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
        { name: "Avatar", rating: 7.9, yearOfRelease: 2009 }
    ]
};
const yearWise = data.movies.reduce((acc, movie) => {
    const year = movie.yearOfRelease;
    if (acc[year]) {
        acc[year].push(movie.name);
    } else {
        acc[year] = [movie.name];
    }
    return acc;
}, {});
for (let year in yearWise) {
    console.log(`${year} : ${yearWise[year].join(", ")}`);
}