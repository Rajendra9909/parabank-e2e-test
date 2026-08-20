//  Accessing array through for loop.
 
 let arr =["Apple", 10, "Orange", 20, "Grapes", 30];

 let sum = 0;

//  console.log(arr.length);

 for (let i=0; i<arr.length; i++){
    console.log(arr[i]);

    let arrEle = arr[i];

    // if(typeof arrEle === "number"){
    // sum+= arrEle;
    // }

    if(typeof arrEle !== "number") continue;
    sum+= arrEle;
 }
 console.log(`Sum of values: ${sum}`);