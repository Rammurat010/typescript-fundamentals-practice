//// Employee Model

interface Employee {
  id: number;
  name: string;
  email: string;
  age: number;
  salary: number;
  department: string;
}

const employeedata: Employee = {
  id: 1,
  name: "Rammurat",
  email: "rammurat@gmail.com",
  age: 28,
  salary: 40000,
  department: "IT",
};

console.log(employeedata);
console.log(employeedata.name);
console.log(employeedata.salary);

// Multiple Employees
const employees: Employee[] = [
  {
    id: 1,
    name: "Rammurat",
    email: "rammurat@gmail.com",
    age: 28,
    salary: 40000,
    department: "IT",
  },

  {
    id: 2,
    name: "Rahul",
    email: "rahul@gmail.com",
    age: 25,
    salary: 35000,
    department: "HR",
  },

  {
    id: 3,
    name: "Amit",
    email: "amit@gmail.com",
    age: 30,
    salary: 50000,
    department: "IT",
  },
];

console.log(employees);

console.log(employees[2].salary);
