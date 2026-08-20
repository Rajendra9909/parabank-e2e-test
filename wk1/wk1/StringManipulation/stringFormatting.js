/* Formatting strings using template literals*/

// Example 1:

let strDate = "2022-01-01"
let endDate = "2022-02-01"
let accNum = 66396483

let emailSub = `ParaBank Statement from ${strDate} to ${endDate} for account ending ${accNum}`

console.log(emailSub);