let tmstmp = "2022-02-26T10:51:52.2072";
let str = "Hello World";
let filename = "invoice_123.pdf";

// 1. Get only date part of the timestamp
let dtArr = tmstmp.split("T");
console.log(dtArr[0]);

// 2. Split the space/first or last character
let strArry = str.split(" ")
console.log(strArry);

// 3. Get only the filename

let filArr = filename.split(".");
console.log(filArr);