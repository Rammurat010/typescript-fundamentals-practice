/////Employee update

interface Employee_update {
  id: number;
  employeeName: string;
  salary: number;
  department: string;
}

const employees_update: Employee_update[] = [
  {
    id: 1,
    employeeName: "ram",
    salary: 100000,
    department: "it",
  },
  {
    id: 2,
    employeeName: "murat",
    salary: 10000,
    department: "me",
  },
  {
    id: 3,
    employeeName: "Rahul",
    salary: 50000,
    department: "cs",
  },
  {
    id: 4,
    employeeName: "mohan",
    salary: 900000,
    department: "bio",
  },
];

for (let employee of employees_update) {
  if (employee.id == 2) {
    ((employee.employeeName = "rakesh"), (employee.salary = 500000));
  }
}
console.log("update data :", employees_update);
