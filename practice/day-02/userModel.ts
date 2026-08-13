interface User {
  id: number;
  name: string;
  sirName: string;
  email: string;
  age: number;
  mobileNumber?: number;
}

const user: User = {
  id: 1,
  name: "rammurat",
  sirName: "Yadav",
  email: "rammurat@gmail.com",
  age: 28,
};
console.log(user);
console.log(user.name);

///////////////  multiple data

interface Users {
  id: number;
  name: string;
  sirName: string;
  email: string;
  age: number;
  mobileNumber?: number;
}

const users: Users[] = [
  {
    id: 1,
    name: "rammurat",
    sirName: "Yadav",
    email: "rammurat@gmail.com",
    age: 28,
  },

  {
    id: 2,
    name: "Rahul",
    sirName: "Kumar",
    email: "rahul@gmail.com",
    age: 25,
    mobileNumber: 876543210,
  },

  {
    id: 3,
    name: "Amit",
    sirName: "Singh",
    email: "amit@gmail.com",
    age: 30,
  },
];

console.log(users);

console.log(users[0].name);
console.log(users[1].name);
console.log(users[2].name);
