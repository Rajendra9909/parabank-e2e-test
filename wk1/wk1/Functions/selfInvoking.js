/* Self Invoked function*/

(function addtwoNum(num1, num2) {
    let sum = num1 + num2;
    console.log(`Sum of ${num1} and ${num2} is: ${sum}`);
    return sum;
})(2, 2);

(function greet(name, greeting= "Hello"){
    console.log(`${greeting} ${name}`);
})("John", "Welcome to Parabank");