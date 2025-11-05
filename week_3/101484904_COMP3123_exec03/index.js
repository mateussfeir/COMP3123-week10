const express = require("express");
const app = express();
const port = 8081;

const employeeModule = require("./Employee");

// Root route
app.get("/", (req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.send("<h1>Welcome to Employee API</h1>");
});

// Return all employees
app.get("/employee", (req, res) => {
  res.json(employeeModule.getAllEmployees());
});

// Return employee names in ascending order
app.get("/employee/names", (req, res) => {
  res.json(employeeModule.getEmployeeNames());
});

// Return total salary
app.get("/employee/totalsalary", (req, res) => {
  res.json({ totalSalary: employeeModule.getTotalSalary() });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
