let isSuccess = true

if(isSuccess === true){
    console.log(`>> storing the db values`);
}
else{
    console.log(`>> No data received`);
    let errCode = "ACCEPT"
    if(errCode === "ACCEPT"){
        console.log(`Continue the execution...`);
    }
    else{
        console.log(`>>> Fail the test`);
    }
}
