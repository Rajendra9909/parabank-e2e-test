"use strict";

// 1. function that returns a value
function addTwonum(num1, num2) {
    let sum = num1 + num2;
    return sum;
}
// 2. function that does an action.
function click(ele) {
    console.log(`Clicking the given element: ${ele}`);
}

// 3. Calling a function.
let total = addTwonum(5, 5);
console.log(total);
click("loginBtn");

// 4. Any type of data can be provided and no type checking is done.
let total1 = addTwonum("Five", "Five");
console.log(total1);

// 5. More or less arguments can be provided.
let total2 = addTwonum();
console.log(total2);

let total3 = addTwonum(5, 5, 5);
console.log(total3);

// 6. Function name and typeOf Operator

console.log(typeof addTwonum(2,2));