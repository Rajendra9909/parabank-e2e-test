//string type

let str = 'Hello Rajendra';
console.log(str); // Output: Hello Rajendra
console.log(`The type of str is:${typeof (str)}`);

let str1 = "Hello Rajendra, welcome to Parabank!";
console.log(str1); // Output: Hello Rajendra, welcome to Parabank!
console.log(`The type of str1 is: ${typeof(str1)}`);  

let str3 = `${str}, Welcome to Parabank!`;
console.log(str3); // Output: Hello Rajendra, welcome to Parabank!
console.log(`The type of str3 is: ${typeof(str3)}`);

// number type
let num = 100;
let num2 = 500.50;
console.log('Sum of num1 and num2: ' + (num + num2)); // Output: 600.5
console.log(`The type of num is: ${typeof(num)}`);
console.log(`The type of num2 is: ${typeof(num2)}`);

//boolean
let bool = true;
console.log(bool); // Output: true

//Object type
let obj={Name:'Rajendra', Age: 32, City:'Hyderabad'};
console.log(obj); // Output: {Name: 'Rajendra', Age: 32, City: 'Hyderabad'}

//array type

let arr= [5,6,7,7,3,5,2]
console.log(arr); // Output: [5,6,7,7,3,5,2]
console.log(`the type of arr is: ${typeof(arr)}`);

//Regex     
let regex = /[a-z]/;
console.log(regex); // Output: /[a-z]/

//undefined 
let val1
let tempObj = null;

console.log(`the type of val1 is: ${typeof(val1)}`);
console.log(`the type of tempObj is: ${typeof(tempObj)}`);
