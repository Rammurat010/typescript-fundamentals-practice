////public

class Mobile {
  public brand: string;

  constructor(brand: string) {
    this.brand = brand;
  }

  public showBrand(): void {
    console.log(` this is new ${this.brand}`);
  }
}

const mobile1 = new Mobile("realme");

console.log(mobile1.brand);
mobile1.showBrand();

/////// private

class Byc {
  private price: number;

  constructor(price: number) {
    this.price = price;
  }

  showPrice(): void {
    console.log(this.price);
  }
}

const byc1 = new Byc(15000);

byc1.showPrice();

////// Error
// console.log(byc1.price);

////// protected

class Parent {
  protected computer: string;
  protected brand: string;

  constructor(computer: string, brand: string) {
    this.computer = computer;
    this.brand = brand;
  }
}

class Child extends Parent {
  showData(): void {
    console.log(` my Computer name is ${this.computer}`);
    console.log(`this is brand name ${this.brand}`);
  }
}

const child1 = new Child("Laptop", "Dell");

child1.showData();
