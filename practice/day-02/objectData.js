"use strict";
let userData = {
    name: "Murat",
    age: 25,
    isActive: true,
};
console.log(userData);
console.log(userData.age);
console.log(userData["name"]);
userData.age = 15;
console.log(userData);
const data = {
    name: "mohn",
    age: 53,
    isObject: true,
    showData() {
        return `My name is ${this.name}`;
    },
};
console.log(data);
console.log(data.showData());
