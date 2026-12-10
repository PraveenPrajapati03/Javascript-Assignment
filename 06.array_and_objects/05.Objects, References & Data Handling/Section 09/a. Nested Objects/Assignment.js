//1. Create a nested object for a book that contains title and a publisher object (with name and year). Print the publisher name.

// let book = {
//     title : "Atomic Habits",
//     publisher : {
//         name : "James Clear",
//         year : 2016
//     }
// };
// console.log(book.publisher.name);



//2. Given the following nested object, update the city to "Hyderabad" and add a new property landmark inside the address.
// var order = {
//     orderId: 101,
//     customer: {
//         name: "Kabir",
//         address: {
//             city: "Pune",
//             pincode: 411001
//         }
//     }
// };

// order.customer.address.city = "Hyderabad";
// order.customer.address["landmark"] = "NaN";



//3. Given this object, delete the pincode and print the complete object after deletion.
// var hotel = {
//     name: "Sea View",
//     location: {
//         city: "Goa",
//         pincode: 403001,
//         state: "Goa"
//     }
// };

// delete hotel.location.pincode;
// console.log(hotel);



//4. Predict the output:
// var movie = {
//     title: "Inception",
//     details: {
//         director: "Nolan",
//         year: 2010
//     }
// };
// movie.details.year = 2010;
// movie.details.rating = 8.8;
// console.log(movie.details);

// Output:- { director: 'Nolan', year: 2010, rating: 8.8 }



//5. Predict the output:
// var product = {
//     id: 501,
//     info: {
//         brand: "Sony",
//         price: 45000
//     }
// };
// delete product.info.price;
// console.log(product.info.brand);
// console.log(product.info.price);

// Output:- 'Sony'
//           undefined