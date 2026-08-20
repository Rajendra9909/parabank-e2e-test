let obj = {
    a: 10, b: 20, c: 30
}

let windows = ["Google", "Amazon", "Youtube"];


// for in loop.
for (let key in obj) {
    console.log(key); // Gets all th keys.
    console.log(obj[key]); // Gets all the values
}

// for of loop
for (let ele of windows) {
    console.log(ele);
}