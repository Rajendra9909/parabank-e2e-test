"use strict";

// 1. Convert a normal function to Arrow function.

// function addtwoNum(num1, num2) {
//     let sum = num1 + num2;
//     return sum;
// }

let sum = (num1, num2) => {
    let sum = num1 + num2;
    return sum;
}

let total = sum(2, 2);
console.log(total);

// 2. Convert a normal function to Arrow function with no parameter

let arrFunc = () => 10 > 5

let result = arrFunc()
console.log(result);

// 3. Convert a normal function to Arrow function with single parameter

let greet = name => console.log(`Welcome ${name} to Parabank`);
greet("Rajendra");

// 4. Convert a normal function to Arrow function with multiple parameters

let greetUser = (name, greeting) => console.log(`${greeting} ${name}`);
greetUser("Rajendra", "Welcome");

// 5. forEach with Arrow function
let windows = ["Google", "Youtube", "Amazon"];

//() => {} 

windows.forEach((val, index, arr) => {
    console.log(val);
    console.log(index);
    console.log(arr);
});
