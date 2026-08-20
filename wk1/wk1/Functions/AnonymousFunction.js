"use strict";

// 1. Function (without name is assigned to a variable)
let addtwoNum1 = function (num1, num2) {
    let sum = num1 + num2;
    return sum;
}

console.log(typeof addtwoNum1);

let val = addtwoNum1(2, 2);
console.log(val);

// 2. function with name assigned to a variable.

let sumFn = function addtwoNum(num1, num2) {
    let sum = num1 + num2;
    return sum;
}

let val1 = sumFn(5, 5);
console.log(val1)