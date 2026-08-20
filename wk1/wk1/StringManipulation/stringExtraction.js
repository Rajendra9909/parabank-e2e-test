"use strict"

let dt = "2022-02-06"

// Extract the date format
let formatDate = dt.slice(2)
console.log(formatDate);

// Extract the year (4 digits)
let year = dt.slice(0, 4)
console.log(year);

// Extract the date
let month = dt.slice(5, 7)
console.log(month);

// Extract date
//let date = dt.slice(8, 10)
let date = dt.slice(-2)
console.log(date);