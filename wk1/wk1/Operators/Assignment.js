/*Assignment Operator*/

//Basic Assignment

let a = 50;

// Chaining Assignment  

let x=y=100;
console.log(`The value of x is: ${x}`);
console.log(`The value of y is: ${y}`);

// Usecase: +=
let start =5;
for(let i=1;i<=5;i++){

    //start = start+i;
    start+= i;
    console.log(`The value of start is: ${start}`);
}