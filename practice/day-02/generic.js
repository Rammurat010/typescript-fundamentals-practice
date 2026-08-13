"use strict";
//// without Generic
function showData(data) {
    return data;
}
console.log(showData("Rammurat"));
///show error
// console.log(showData(28));
//// with Generic
function genricData(genric_data) {
    return genric_data;
}
console.log(genricData("murat"));
console.log(genricData(28));
console.log(genricData(false));
