/////////////////Employee removal

interface Employee_removal {
  id: number;
  employeeName: string;
  salary: number;
  department: string;
}

const employee_removal: Employee_removal[] = [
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

//// remove id
let removeId = 2;
let result = employee_removal.filter((user) => user.id !== removeId);
console.log(" after remove data :", result);
