// Mateus de Souza Carvalho Melco Sfeir
// 101484904

// Exercise 1
// Rewrite using ES6 (const/let, arrow fn, template literals, for..of)
const numbers = [1, 2, 3];

const printSquares = (arr) => {
  for (let num of arr) {
    console.log(`Square of ${num} is ${num * num}`);
  }
};

printSquares(numbers);


// Exercise 2
// Function to capitalize first letter using destructuring + spread
const capitalize = (str) => {
  const [first, ...rest] = str;
  return first ? first.toUpperCase() + rest.join("") : "";
};

console.log(capitalize("mateus")); // Mateus
console.log(capitalize(""));       // ""


// Exercise 3
// Use .map() with capitalize
const colors = ["red", "green", "blue", "yellow"];
const newColors = colors.map(capitalize);

console.log(newColors); // ["Red","Green","Blue","Yellow"]


// Exercise 4
// Use .filter() to keep numbers >= 20
const filterNumbers = (arr) => {
  return arr.filter(num => num >= 20);
};

console.log(filterNumbers([9, 8, 27, 30, 19, 20, 21]));


// Exercise 5
// Use .reduce() to calculate sum and product
const sumAndProduct = (arr) => {
  return arr.reduce((acc, curr) => {
    acc.sum += curr;
    acc.product *= curr;
    return acc;
  }, { sum: 0, product: 1 });
};

console.log(sumAndProduct([1, 2, 3, 4])); // { sum: 10, product: 24 }


// Exercise 6
// ES6 class with subclass
class Car {
  constructor(model, year) {
    this.model = model;
    this.year = year;
  }
}

class Sedan extends Car {
  constructor(model, year, balance) {
    super(model, year);
    this.balance = balance;
  }
}

const myCar = new Sedan("Civic", 2020, 5000);
console.log(myCar);
