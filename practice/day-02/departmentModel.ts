interface Department {
  id: number;
  name: string;
  manager: string;
  employeeCount: number;
}

const department: Department = {
  id: 1,
  name: "IT",
  manager: "Rammurat",
  employeeCount: 5,
};

console.log(department);
console.log(department.name);
console.log(department.manager);

/////// multiple

interface DepartmentData {
  id: number;
  name: string;
  manager: string;
  employeeCount: number;
}

const departmentData: DepartmentData[] = [
  {
    id: 1,
    name: "IT",
    manager: "Rammurat",
    employeeCount: 5,
  },

  {
    id: 2,
    name: "HR",
    manager: "Rahul",
    employeeCount: 5,
  },

  {
    id: 3,
    name: "Sales",
    manager: "mohit",
    employeeCount: 3,
  },
];

console.log(departmentData);
console.log(departmentData[2].manager);
console.log(departmentData[2].name);
