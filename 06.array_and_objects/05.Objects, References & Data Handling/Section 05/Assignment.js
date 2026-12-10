//1. Create an object s1 with name and marks. Create a copy using Object.assign(). Change the marks in the copy and print both objects.

// let s1 = {
//     name : "Mohit",
//     marks : 100
// };
// let s2 = {};
// Object.assign(s2, s1);
// s2.marks = 99;
// console.log(s1);
// console.log(s2);



//2. Create an object and make a copy using the spread operator. Change the name in the copy and print both.

// let s1 = {
//     name : "mohit",
//     age : 17
// };
// let s2 = {...s1};
// s2.name = "NaN";
// console.log(s1);
// console.log(s2);



//3. Create an array arr1 = [10, 20, 30]. Create a copy using slice(). Add 40 to the copy and print both arrays.

// let arr1 = [10, 20, 30];
// let arr2 = arr1.slice()
// arr2.push(40);
// console.log(arr1);
// console.log(arr2);



//4. Create an array and make a copy using the spread operator. Change the first element of the copy and print both arrays.

// let arr = [10, 20, 30];
// let arr1 = [...arr];
// arr1[0] = 1;
// console.log(arr);
// console.log(arr1);



//5. Predict the output:
// var obj1 = { x: 10 };
// var obj2 = Object.assign({}, obj1);
// obj2.x = 20;
// console.log(obj1.x);
// console.log(obj2.x);

// 10
// 20



//6. Predict the output:
// var a = [1, 2, 3];
// var b = [...a];
// b.push(4);
// console.log(a);
// console.log(b);

// [1, 2, 3]
// [1, 2, 3, 4]



//7. What is the difference between copying an object using assignment (=) and using Object.assign() or spread operator?

// Copying an object using the assignment (=) only copy the reference of the object, whereas, Object.assign() or spread operator create a new object with the data of the object.