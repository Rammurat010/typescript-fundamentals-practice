class Car {
  nameCar: string;
  count: number;

  constructor(nameCar: string, count: number) {
    this.nameCar = nameCar;
    this.count = count;
  }

  showAll(): void {
    console.log(`I have ${this.count} cars and name is ${this.nameCar}`);
  }
}

/////Child Class
class NewCar extends Car {
  color: string;

  constructor(nameCar: string, count: number, color: string) {
    super(nameCar, count);
    this.color = color;
  }

  showColor(): void {
    console.log(`Car color is ${this.color}`);
  }
}

let car1 = new NewCar("Tata", 3, "Black");

console.log(car1.count);
car1.showAll();
car1.showColor();
