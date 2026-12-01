// Q1
let student1 = {
    scores : [28, 83, 36, 48, 36],
    total : function() {
        let totalSum = 0
        for (let score = 0; score < this.scores.length; score++) {
            totalSum += this.scores[score]
        }
        return totalSum
    }
}
console.log(student1.total())

// Q2
let student2 = {
    name : "praveen",
    age : 17,
    marks : [100, 100, 100, 100, 100, 100],
    getAverage : function(){
        let total = 0
        for (let i = 0; i < this.marks.length; i++) {
            total += this.marks[i]
        }
        return total / this.marks.length
    }
}
console.log(student2.getAverage())

// Q3
let student3 = {
    name : "praveen",
    age : 17,
    marks : [100, 100, 100, 100, 100, 100],
    getAverage : function(){
        let total = 0
        for (let i = 0; i < this.marks.length; i++) {
            total += this.marks[i]
        }
        return `Total => ${total}
        Average =>  ${total / this.marks.length}`
    }
}
console.log(student3.getAverage())

// Q4
let student4 = {
    name : "praveen",
    age : 17,
    marks : [100, 100, 100, 100, 100, 100],
    HighestMarks : function(){
        let maximunMarks = -Infinity
        for (let i = 0; i < this.marks.length; i++) {
            if (this.marks[i] > maximunMarks) {
                maximunMarks = this.marks[i]
            }
        }
        return maximunMarks
    }
}
console.log(student4.HighestMarks())

// Q5
let student = {
    name : "praveen",
    scores : [100, 100, 100, 100, 100, 100],
    getAverage : function(){
        let total = 0
        for (let i = 0; i < this.scores.length; i++) {
            total += this.scores[i]
        }
        return total / this.scores.length
    },
    grade : function() {
        average = this.getAverage()
        if (average >= 75) {
            return "A"
        } else if (average >= 50) {
            return "B"
        } else {
            return "C"
        }
    }
}
console.log(student.grade())