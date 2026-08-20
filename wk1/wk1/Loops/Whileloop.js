let count = 1;
let isDataReturned = false;

while (isDataReturned === false && count<=10) {
    console.log(count);
    if (count == 5) {
        isDataReturned = true;
    }
    count++;
}