interface Data {
  nameData: string;
  age: number;
  isActiveValue: boolean;
  city?: string; //Optional property

  showValue(): void;
  sum(a: number, b: number): number;
}

const dataValueUser: Data = {
  nameData: "murat",
  age: 25,
  isActiveValue: true,

  showValue() {
    console.log("myname is ", this.nameData);
  },
  sum(a: number, b: number): number {
    return a + b;
  },
};

console.log(dataValueUser);
console.log(dataValueUser.nameData);
dataValueUser.showValue();
console.log(dataValueUser.sum(3, 5));
