// string
let nameClint: string = "murat";
console.log(nameClint);

//number
let age: number = 28;
let price: number = 23.4;
console.log(age);
console.log(price);

///boolean
let isHappy: boolean = true;
console.log(isHappy);

/// Array

let arr: number[] = [3, 4, 5, 6, 7];
let array: string[] = ["ram", "yadav"];
console.log(arr);
console.log(array);

/// tuple

let userData: [string, number] = ["murat", 28];
console.log(userData);

//object

let userObject: {
  nameObject: string;
  age: number;
} = {
  nameObject: "murat",
  age: 30,
};

console.log(userObject);

///union

let ageUnion: string | number;
ageUnion = "33";
ageUnion = 34;
console.log(ageUnion);
// console.log(ageUnion)

///literal

let direction: "left" | "right";
direction = "left";

console.log(direction);

//// any
let dataAny: any;
dataAny = "ram";
dataAny = 343;
console.log(dataAny);

/// void
function sum(): void {
  console.log("sum of 2 number");
}
sum();
