let val1 = "5";
let val2 = "5.5";

console.log(`The type of val1 is: ${typeof(val1)}`);

console.log(`The type of val2 is: ${typeof(val2)}`);

// convert string to number

// let result1 = parseInt(val1);
// let result2 = parseFloat(val2);

//Unary plus

result1 = +val1;
result2 = +val2;

console.log(`The value of val1 post conversion is: ${result1} and its type is "${typeof(result1)}"`);
console.log(`The value of val2 post conversion is: ${result2} and its type is "${typeof(result2)}"`);

//convert to a String type

console.log(result1.toString());
console.log(result2.toString());