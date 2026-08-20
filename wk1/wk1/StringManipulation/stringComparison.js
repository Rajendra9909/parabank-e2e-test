/* String comparison
1. Full Match
2. Partial Match - includes(), startsWith(), endsWith()*/

"use strict";
let filename = "Invoice.pdf"
//Full Match
if (filename.toUpperCase().trim() === "INVOICE.PDF") {
    console.log(`File name matches...`);
}
// Partial Match
if (filename.startsWith("Invoice")) {
    console.log(`Yes it starts with invoice...`);
}

if (filename.endsWith(".pdf")) {
    console.log(`Filename correctly matched`);
}