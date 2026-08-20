"use strict";

function sum(num1, num2, ...numN) {

    let total = 0;
    console.log(arguments);

    console.log(arguments[2]);
    // let sum = num1+ num2;
    // return sum;

    console.log(arguments.length);

    for (let i = 0; i < arguments.length; i++) {
        total += arguments[i];
    }
    return total;
}

let val = sum(2, 2, 3, 3);
console.log(val);