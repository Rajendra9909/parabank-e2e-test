/*Usecase 1: AND (&&) check if a given val is text*/

// let val ="Welcome to Parabank";

let val = 10;

console.log(typeof(val));

if(typeof (val)== "string" && val.length>1){

    console.log(`The given value is a valid string and its length is: ${val.length}`);
}else{
    console.log(`The given value is not a valid string, ${typeof(val)}`);
}

console.log("==========================================");
// Usecase 2: OR (||) check if a given val day is weekend or not

let day ="Saturday";
if(day==="Saturday"||day==="Sunday"){               
    console.log(`The given day is: ${day} is a weekend`);        
}   
else{
    console.log(`The given day: ${day} is a weekday`);
}

console.log("==========================================");

// Usecase 3: NOT (!) check if a given val is not a number

let firstName = "Rob";
let lastName = "Bob";
if(!firstName||!lastName){
    console.log(`Given value:${firstName} and ${lastName} is not a valid data`);
}else{
    console.log(`Given value:${firstName} and ${lastName} is a valid data`);
}

console.log("==========================================");

// Usecase 4: Logical OR for default value assignment

/*Here the target browser is not defined, 
so the default value "Chrome" will be assigned to the browser variable.*/

let targetBrowser = "Safari";
let browser = targetBrowser || "Chrome";
console.log(`The browser is: ${browser}`);