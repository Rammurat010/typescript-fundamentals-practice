"use strict";
///Function with No Return — void
function show() {
    console.log("hii every one");
}
show();
//Function with String Return
function showName(name) {
    return name;
}
console.log(showName("murat"));
///Function with number Return
function ageValue(age) {
    return age;
}
console.log(ageValue(44));
/////function with parameters
function addData(a, b) {
    return a + b;
}
console.log(addData(2, 3));
///Function with Boolean Return
function checkData(a) {
    return a > 10;
}
console.log(checkData(4));
///Multiple Parameters
function mulData(sirName, ageValue) {
    return `${sirName} of ${ageValue}`;
}
console.log(mulData("yadav", 66));
////Optional Parameter
function optionData(sirData, ageData) {
    return `${sirData} of ${ageData}`;
}
console.log(optionData("yadav"));
console.log(optionData("yadav", "87"));
////Default Parameter
function welcome(name = "Murat") {
    return "Welcome " + name;
}
console.log(welcome());
console.log(welcome("Rammurat"));
///union
function unionData(a) {
    if (a > 5) {
        return "value a greter then 5";
    }
    return 5;
}
console.log(unionData(10));
console.log(unionData(3));
///Arrow function
const getName = (name) => {
    return name;
};
console.log(getName("Rammurat"));
const arrowData = (a, b) => {
    return a + b;
};
console.log(arrowData(2, 4));
