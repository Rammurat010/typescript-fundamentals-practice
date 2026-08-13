//////User filtering
interface Userfiltering {
  id: number;
  name: string;
  sirName: string;
  age: number;
  email: string;
  mobile?: number;
}
const userFiltering: Userfiltering[] = [
  {
    id: 1,
    name: "murat",
    sirName: "yadav",
    age: 26,
    email: "murat@gmail.com",
  },
  {
    id: 1,
    name: "aman",
    sirName: "rai",
    age: 28,
    email: "murat@gmail.com",
  },
  {
    id: 1,
    name: "mohan",
    sirName: "gupt",
    age: 25,
    email: "murat@gmail.com",
    mobile: 8975756463,
  },
  {
    id: 1,
    name: "ram",
    sirName: "yadav",
    age: 23,
    email: "murat@gmail.com",
    mobile: 9978756463,
  },
];

// console.log(userFiltering);

///// User filtering with filter

let data = userFiltering.filter((user) => {
  return user.age > 25;
});

// console.log(data);

///// User filtering for...of

let filterData: Userfiltering[] = [];

for (let user of userFiltering) {
  if (user.age > 25) {
    filterData.push(user);
  }
}

// console.log(filterData);

//// filtering forEach

let filterDataForEach: Userfiltering[] = [];
userFiltering.forEach((user) => {
  if (user.sirName == "yadav") {
    filterDataForEach.push(user);
  }
});

console.log(filterDataForEach);
