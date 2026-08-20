// Usecase 1: Set log level for different run environment. 


// Base Usecase:
let runner ="local";
let logLevel = runner==="local"?"Info":"Error";
console.log(`The log level is: ${logLevel}`);

console.log("==========================================");

// Advanced Usecase:
let runner1 ="dev";
let loglevel1=runner1==="local"?"Info":runner1==="dev"? "Debug": "Error";
console.log(`The log level is: ${loglevel1}`);