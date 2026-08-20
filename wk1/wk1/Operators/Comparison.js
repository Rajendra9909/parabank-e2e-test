//Usecase1: Strict equality operator (===) checks for both value and type equality. 
// It returns true if both are the same, otherwise false.

let a ="five";
let b =5;

console.log(a==b); //false

console.log(a===b); //false

console.log(+"five"); //NaN

// Usecase 2: not equal operator (!==) checks for both value and type equality.

console.log(1 !==2);