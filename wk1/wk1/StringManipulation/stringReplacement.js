let filename = "invoice_123.pdf";
let query_template = `SELECT * FROM {{table_name}}`
let dt = "2022-02-01";

//1. Get the filename
let fileVal = filename.replace(".pdf", "");
console.log(fileVal);

//2. Rename the fileextension from .pdf to .txt
let fileVal2 = filename.replace(".pdf", ".txt");
console.log(fileVal2);

//3. Replace the table_name with Accounts.
let actQuery = query_template.replace("{{table_name}}", "{{Account}}");
console.log(actQuery);

//4.  Convert the given date to YYYYMMDD format
let modDate = dt.replace(/-/g, "")
console.log(modDate);