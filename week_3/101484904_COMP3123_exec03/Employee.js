//TODO - Create Employee Module here and export to use in index.js

const employees = [
  { id: 1, fullName: "Alice Johnson", salary: 5000 },
  { id: 2, fullName: "Bob Smith", salary: 4500 },
  { id: 3, fullName: "Charlie Brown", salary: 6000 }
];

function getAllEmployees() {
  return employees;
}

function getEmployeeNames() {
  return employees.map(e => e.fullName).sort();
}

function getTotalSalary() {
  return employees.reduce((sum, e) => sum + e.salary, 0);
}

module.exports = { getAllEmployees, getEmployeeNames, getTotalSalary };
