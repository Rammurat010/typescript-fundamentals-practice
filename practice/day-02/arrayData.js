"use strict";
// array string
let arrayString = ["ram", "typeScript", "data"];
console.log(arrayString);
//array number
let arrayNumber = [3, 4, 5, 6, 7, 8];
console.log(arrayNumber);
//boolean
let arrayBoolean = [true, false, true];
console.log(arrayBoolean);
///union array
let arrayUnion = ["ram", 34, "hd", 33];
arrayUnion.push(1000);
arrayNumber.pop();
console.log(arrayUnion);
console.log(arrayUnion[2]);
console.log(arrayUnion.length);
//// for loop
let numbers = [10, 20, 30];
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
