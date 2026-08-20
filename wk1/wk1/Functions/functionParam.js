"use strict";

// 1. Default Parameter

function greet(name, greeting = "Welcome to ParaBank") {
    console.log(`${greeting}, ${name}`);
}

greet("Rob", "Hi");

// 2. Passing undefined/ any falsy values if not unknown

function printFullname(fname, mname, lname) {
    //console.log(`The full name is: ${fname} ${mname} ${lname}`);
    if (mname) {
        console.log(`The full name is: ${fname} ${mname} ${lname}`);
    }

    else {
        console.log(`The full name is: ${fname} ${lname}`);
    }
}

printFullname("Rajendra", undefined, "Nayak");

// 3. Passing Primitive
function myName(fpersonObj) {
    console.log(`${fpersonObj.firstname} ${fpersonObj.lastname} `);
}

myName({
    firstname: "Rajendra",
    lastname: "Nayak"
});