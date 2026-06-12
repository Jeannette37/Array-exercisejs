
//Section ABasic Manipulation (Syntax & Mutators)


//exercise1: Array Initialization and Property Access

let productCategories = [
  "Electronics",
  "Books",
  "Clothes",
  "Food",
  "Sports"
];

console.log(productCategories[0]);

console.log(productCategories[productCategories.length - 1]);

console.log(productCategories.length);

productCategories[1] = "Furniture";

console.log(productCategories);

//exercise2: Mutator Methods (push, pop, shift, unshift, splice)


let inventory = [10, 20, 30];

inventory.push(40);
console.log(inventory);

inventory.pop();
console.log(inventory);

inventory.unshift(0);
console.log(inventory);

inventory.shift();
console.log(inventory);

inventory.splice(1, 1, 25, 35);
console.log(inventory);

//exercise3:Shallow Copying and the Reference Trap

let originalScores = [90, 85, 78];

let referenceCopy = originalScores;

referenceCopy[0] = 100;

console.log(originalScores);
console.log(referenceCopy);


let spreadCopy1 = [...originalScores];

spreadCopy1[2] = 50;

console.log(originalScores);
console.log(spreadCopy1);

//Section B: Searching & Checking (Accessors & Iterators)

//exercise4:Finding Elements by Value and Index

let studentNames = ["Alice", "Bob", "Charlie", "Alice", "David"];

console.log(studentNames.indexOf("Alice"));

console.log(studentNames.lastIndexOf("Alice"));

console.log(studentNames.includes("Charlie"));

console.log(studentNames.includes("Eve"));


//exercise5:Advanced Search with Conditionals (find, findIndex)


let products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 75 }
];

let product = products.find(item => item.id === 2);

console.log(product);

let index = products.findIndex(item => item.price > 1000);

console.log(index);

//exercise6:Checking Array Integrity (some, every)


let userAges = [18, 24, 33, 16, 40];

console.log(userAges.some(age => age < 18));

console.log(userAges.every(age => age >= 18));

console.log(userAges.some(age => age % 5 === 0));

//Section C: Transformation & Reordering
//exercise7:Sorting and Reversing

let dataPoints = [42, 10, 500, 2, 77];

let ascending = [...dataPoints].sort((a, b) => a - b);
console.log(ascending);

let descending = [...dataPoints].sort((a, b) => b - a);
console.log(descending);

let reversed = [...dataPoints].reverse();
console.log(reversed);

//exercise8: Concatenation, Joining, and Slicing

let arr1 = ["A", "B"];
let arr2 = ["C", "D"];

let sentenceParts = [
  "Hello",
  "world",
  "this",
  "is",
  "great"
];

console.log(arr1.concat(arr2));

console.log(sentenceParts.join(" "));

console.log(sentenceParts.slice(1, 4));

//Section D: Functional Programming (Higher-Order Methods)

//exercise9:Flattening Arrays (flat)


let nestedList = [1, [2, 3], [4, [5, 6]], 7];

console.log(nestedList.flat());

console.log(nestedList.flat(Infinity));


//exercise10: Mapping Data (map)


let pricesUSD = [10.50, 20.00, 5.25];

let localPrices = pricesUSD.map(price => price * 1.3);

console.log(localPrices);

let labels = pricesUSD.map(
  price => `Item price: $${price.toFixed(2)}`
);

console.log(labels);

//exercise11: Filtering Data (filter)

let testScores = [45, 78, 92, 30, 65, 88];

let passingScores = testScores.filter(
  score => score >= 70
);

console.log(passingScores);

let average =
  testScores.reduce((sum, score) => sum + score, 0) /
  testScores.length;

let belowAverage = testScores.filter(
  score => score < average
);

console.log(belowAverage);

//Exercise 12: Aggregating Data (reduce)
let pricesUSD1 = [10.50, 20.00, 5.25];

let total = pricesUSD1.reduce(
  (sum, price1) => sum + price1,
  0
);

console.log(total);

let maxPrice = pricesUSD1.reduce(
  (max, price1) => price1 > max ? price1 : max
);

console.log(maxPrice1);

let count = pricesUSD1.reduce(
  (total, price1) => price1 > 15 ? total + 1 : total,
  0
);

console.log(count);

//Section E: Objects Inside Arrays (Real-World Data Structures)
//Exercise 13: Sorting Objects

let users = [
  { name: "Zoe", age: 30 },
  { name: "Adam", age: 25 },
  { name: "Charlie", age: 30 }
];

users.sort((a, b) => a.age - b.age);

console.log(users);

users.sort((a, b) => {
  if (a.age !== b.age) {
    return a.age - b.age;
  }

  return a.name.localeCompare(b.name);
});

console.log(users);


//Exercise 14: Mapping and Filtering Objects

let names = users.map(user => user.name);

console.log(names);

let olderUsers = users.filter(
  user => user.age > 28
);

console.log(olderUsers);

//Section F: Multi-Dimensional Arrays (Matrices)
//Exercise 15: Creating and Accessing a Matrix

let gameBoard = [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0]
];

gameBoard[1][1] = 1;

console.log(gameBoard[0][2]);

//Exercise 16: Looping Through a Matrix
let sum = 0;

for (let i = 0; i < gameBoard.length; i++) {
  for (let j = 0; j < gameBoard[i].length; j++) {
    console.log(gameBoard[i][j]);
    sum += gameBoard[i][j];
  }
}

console.log(sum);

//Section G: Mini Projects
//Project 1: Student Result System

let students = [
  { name: "A", score: 85 },
  { name: "B", score: 45 },
  { name: "C", score: 92 },
  { name: "D", score: 68 }
];

let passedStudents = students.filter(
  student => student.score >= 70
);

console.log(passedStudents);

let averageScore =
  students.reduce(
    (sum, student) => sum + student.score,
    0
  ) / students.length;

console.log(averageScore);

let topScorer = students.reduce(
  (best, student) =>
    student.score > best.score ? student : best
);

console.log(topScorer);


//Project 2: Shopping Cart Management
let cart = [
  { id: 1, name: "Shirt", price: 20, quantity: 2 },
  { id: 2, name: "Pants", price: 50, quantity: 1 }
];

let totalCost = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);

console.log(totalCost);

let itemIndex = cart.findIndex(
  item => item.id === 1
);

cart[itemIndex].quantity = 3;

console.log(cart);

let updatedCart = cart.filter(
  item => item.id !== 2
);

console.log(updatedCart);

//Section H: Advanced Challenges
//Challenge 1: Remove Duplicates Without Set

let data = [1, 5, 2, 8, 5, 1, 9, 2];

let uniqueData = data.filter(
  (value, index) =>
    data.indexOf(value) === index
);

console.log(uniqueData);

//Challenge 2: Recreate reduce Using a Loop

function myReduce(array, callback, initialValue) {
  let accumulator = initialValue;

  for (let i = 0; i < array.length; i++) {
    accumulator = callback(
      accumulator,
      array[i]
    );
  }

  return accumulator;
}

let result = myReduce(
  [1, 2, 3, 4],
  (acc, num) => acc + num,
  0
);

console.log(result);

//Challenge 3: Shallow vs. Deep Copy for Nested Objects
let company = [
  {
    name: "A",
    details: {
      city: "NY"
    }
  }
];

let spreadCopy = [...company];

spreadCopy[0].details.city = "LA";

console.log(company);
console.log(spreadCopy);

// Both changed because nested objects are shared.

let deepCopy = JSON.parse(
  JSON.stringify(company)
);

deepCopy[0].details.city = "Chicago";

console.log(company);
console.log(deepCopy);

// Only deepCopy changed.


//Final Challenge
//Project: Tic-Tac-Toe Board Analyzer

let board = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""]
];

board[0][0] = "X";
board[1][1] = "O";

function checkWin(board, playerSymbol) {

  for (let i = 0; i < 3; i++) {
    if (
      board[i][0] === playerSymbol &&
      board[i][1] === playerSymbol &&
      board[i][2] === playerSymbol
    ) {
      return true;
    }
  }

  for (let i = 0; i < 3; i++) {
    if (
      board[0][i] === playerSymbol &&
      board[1][i] === playerSymbol &&
      board[2][i] === playerSymbol
    ) {
      return true;
    }
  }

  if (
    board[0][0] === playerSymbol &&
    board[1][1] === playerSymbol &&
    board[2][2] === playerSymbol
  ) {
    return true;
  }

  if (
    board[0][2] === playerSymbol &&
    board[1][1] === playerSymbol &&
    board[2][0] === playerSymbol
  ) {
    return true;
  }

  return false;
}

console.log(checkWin(board, "X"));
console.log(checkWin(board, "O"));





