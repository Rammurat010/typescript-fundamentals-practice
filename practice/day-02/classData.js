"use strict";
class Car {
    nameCar;
    count;
    constructor(nameCar, count) {
        this.nameCar = nameCar;
        this.count = count;
    }
    showAll() {
        console.log(`I have ${this.count} cars and name is ${this.nameCar}`);
    }
}
/////Child Class
class NewCar extends Car {
    color;
    constructor(nameCar, count, color) {
        super(nameCar, count);
        this.color = color;
    }
    showColor() {
        console.log(`Car color is ${this.color}`);
    }
}
let car1 = new NewCar("Tata", 3, "Black");
console.log(car1.count);
car1.showAll();
car1.showColor();
