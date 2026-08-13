let userData: {
  name: string;
  age: number;
  isActive: boolean;
} = {
  name: "Murat",
  age: 25,
  isActive: true,
};
console.log(userData);
console.log(userData.age);
console.log(userData["name"]);
userData.age = 15;

console.log(userData);

// let clintData = {
//   name: "murat",
//   age: 30,
// };
// clintData.city = "maharajganj";
// console.log(clintData);

/// interface

interface clintData {
  name: string;
  age: number;
  isObject: boolean;
  showData(): string;
}

const data: clintData = {
  name: "mohn",
  age: 53,
  isObject: true,
  showData(): string {
    return `My name is ${this.name}`;
  },
};

console.log(data);

console.log(data.showData());
