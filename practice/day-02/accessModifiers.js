"use strict";
////public
class Mobile {
    brand;
    constructor(brand) {
        this.brand = brand;
    }
    showBrand() {
        console.log(` this is new ${this.brand}`);
    }
}
const mobile1 = new Mobile("realme");
console.log(mobile1.brand);
mobile1.showBrand();
/////// private
class Byc {
    price;
    constructor(price) {
        this.price = price;
    }
    showPrice() {
        console.log(this.price);
    }
}
const byc1 = new Byc(15000);
byc1.showPrice();
////// Error
// console.log(byc1.price);
////// protected
class Parent {
    computer;
    brand;
    constructor(computer, brand) {
        this.computer = computer;
        this.brand = brand;
    }
}
class Child extends Parent {
    showData() {
        console.log(` my Computer name is ${this.computer}`);
        console.log(`this is brand name ${this.brand}`);
    }
}
const child1 = new Child("Laptop", "Dell");
child1.showData();
