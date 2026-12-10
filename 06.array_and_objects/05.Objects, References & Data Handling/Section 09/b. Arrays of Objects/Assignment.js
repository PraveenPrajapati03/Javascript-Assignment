//1. Create an array of 4 book objects. Each book should have title and price. Print the title of the third book.

// let books = [
//     {title : "Atomic Habits", price : 599},
//     {title : "Do it Today", price : 299},
//     {title : "The Art of living Alone", price : 490},
//     {title : "How to win friends and influence people", price : 389},
// ];
// console.log(books[2].title);



//2. Given the following array, add a new product and then update the price of the first product to 55000.
// var products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Tablet", price: 15000 }
// ];

// products.push({name : "Watch", price : 5000});
// products[0].price = 55000;



//3. Given this array of movies, create a new array of movies whose rating is 8 or above and sort an array in descending order.
// var movies = [
//     { title: "Interstellar", rating: 8.6 },
//     { title: "Inception", rating: 8.8 },
//     { title: "Tenet", rating: 7.5 },
//     { title: "Dunkirk", rating: 7.8 },
//     { title: "Gravity", rating: 8.7 }
// ];

// let newMovies = []
// for (let i of movies) {
//     if (i.rating >= 8) {
//         newMovies.push(i)
//     }
// }
// newMovies.sort((a, b) => b.rating - a.rating)
// console.log(newMovies);



//4. Sort the following array of cars in ascending order of price and print the sorted array.
// var cars = [
//     { brand: "Hyundai", price: 900000 },
//     { brand: "Tata", price: 750000 },
//     { brand: "Honda", price: 1100000 },
//     { brand: "Maruti", price: 650000 }
// ];

// cars.sort((a, b) => a.price - b.price);
// console.log(cars);



//5. From the given array of courses, calculate the total fees of all courses and also find the average fee.
// var courses = [
//     { name: "HTML", fees: 3000 },
//     { name: "CSS", fees: 2500 },
//     { name: "JavaScript", fees: 5000 },
//     { name: "React", fees: 7000 }
// ];

// totalFees = 0;
// for (let i in courses) {
//     totalFees += courses[i].fees
// };
// console.log(totalFees);
// console.log(totalFees / courses.length);



//6. Predict the output:
// var books = [
//     { title: "Atomic Habits", price: 400 },
//     { title: "Deep Work", price: 350 }
// ];
// books.push({ title: "Ikigai", price: 300 });
// books[0].price = 450;
// console.log(books[2].title);
// console.log(books[0].price);

// Output:- Ikigai
//          450



//7. Predict the output:
// var orders = [
//     { id: 1, amount: 1500 },
//     { id: 2, amount: 2200 },
//     { id: 3, amount: 1800 }
// ];
// var result = [];
// for (var i = 0; i < orders.length; i++) {
//     if (orders[i].amount > 1600) {
//         result.push(orders[i]);
//     }
// }
// console.log(result.length);

// Output:- 2