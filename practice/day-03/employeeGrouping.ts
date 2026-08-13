////Employee grouping by department

interface Employee_grouping {
  id: number;
  employeeName: string;
  salary: number;
  department: string;
}

const employeeGroupingData: Employee_grouping[] = [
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
    department: "it",
  },
  {
    id: 4,
    employeeName: "mohan",
    salary: 900000,
    department: "me",
  },
];

let resultItData: Employee_grouping[] = [];

let resultMeData: Employee_grouping[] = [];

for (let user of employeeGroupingData) {
  if (user.department == "me") {
    resultMeData.push(user);
  } else if (user.department == "it") {
    resultItData.push(user);
  } else {
    console.log("no match");
  }
}

console.log("it grouping :", resultItData);
console.log("me grouping :", resultMeData);
