// Usecase: Nested If condition      

let err = "DataValidation"

if(err === "ERROR"){
    console.log(`>>> Retry ------`);
} else if(err === "Assertion Error"){
    console.log(`>>>Fail the testcase`);
} else if(err ==="DataValidation"){
    console.log(`>>>. read the test data file....`);
} else {
    console.log(`Print the error message`);
}