"use strict";
const dataValueUser = {
    nameData: "murat",
    age: 25,
    isActiveValue: true,
    showValue() {
        console.log("myname is ", this.nameData);
    },
    sum(a, b) {
        return a + b;
    },
};
console.log(dataValueUser);
console.log(dataValueUser.nameData);
dataValueUser.showValue();
console.log(dataValueUser.sum(3, 5));
