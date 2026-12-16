// Q1
let arr1 = [10, 20, 30]
let arr2 = [...arr1,40]
console.log(arr2)

// Q2
let frontend = ["HTML", "CSS"]
let backend = ["Node", "MongoDB"]
let fullStack = [...frontend,...backend]
console.log(fullStack)

// Q3
let scores = [45, 67, 89, 32, 90]
let newScore = [0,...scores,100]
console.log(newScore)
let s = "JavaScript"
let ls = [...s]
console.log(ls)