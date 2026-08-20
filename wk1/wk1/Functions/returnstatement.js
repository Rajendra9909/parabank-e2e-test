"use strict";

let addtwoNum1 = function (num1, num2) {
    let sum = num1 + num2;
    return sum;
}

function addNums(num1, num2) {
    // return num1 + num2;

    return { total: num1 + num2 }
}

// Calling the function

let total = addNums(2, 2);
console.log(total);

// Returning the function
function addNumber(num1, num2) {
    return function () {
        return num1 + num2;
    }
    //return{total: num1 + num2}
}

// Calling the above function
let tot = addNumber(2, 2)
console.log(tot());

// with conditional statement
function addNums(num1, num2) {

    if (!num1) {
        return
    }
    let sum = num1 + num2;
    return sum;
}

let sumofNum = addNums(undefined, 10);
console.log(sumofNum)