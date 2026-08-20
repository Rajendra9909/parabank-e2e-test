let str = "Application # {12345} submitted"

let strIndex = str.indexOf("{");

let endIndex = str.lastIndexOf("}");

console.log(strIndex);
console.log(endIndex);

let fullString = str.slice(strIndex+1, endIndex);
console.log(fullString);