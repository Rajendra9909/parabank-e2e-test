let $greeting = "Welcome to Parabank!";
console.log($greeting); // Output: Welcome to Parabank!

let _greeting1 = "Welcome to Parabank Iternational limited!";
console.log(_greeting1); // Output: Welcome to Parabank!

let greeting2 = "Welcome to Parabank state Limited!";
console.log(greeting2, _greeting1); // Output: Welcome to Parabank!

// let 

let val = 0;
val = 10;
console.log(val); // Output: 10

// const
const APP_URL = 'https://parabank.parasoft.com/parabank/index.htm';
console.log(APP_URL); // Output: undefined

const count =0;

if(true){
    const count =10;
    console.log("The value of count inside if block is:", count);// Output: 10   
}

console.log("The value of count if block is:", count);// Output: 10   
