// Q1
// Variable swapping means exchanging the values of two variables with each other.
// In JavaScript, we can swap two variables easily using array destructuring without creating a third (temporary) variable.

// Q2
let x = 50;
let y = 100;
[x, y] = [y, x];
console.log(x); // 100
console.log(y); // 50

// Q3
let a = 15;
let b = 25;
[a, b] = [b, a];
console.log(a, b);

// Q4
let firstName = "praveen";
let lastName = "prajapati";
[firstName,lastName]=[lastName,firstName]
console.log(firstName,lastName)

// Q5
let a5 = 10;
let b5 = 20;
let c5 = 30;
[a5,b5,c5]=[c5,a5,c5]
console.log(a5,b5,c5)

// Q6
let x6 = 5;
let y6 = 10;
let z6 = 15;
[x6,y6,z6]=[z6,y6,x6]
console.log(x6,y6,z6)

// Q7
let p1=65
let p2=89
let p3=118;
[p1,p2,p3]=[p3,p1,p2];
console.log(p1,p2,p3)