// TODO: Create a multiline string using template literals
let myName = "Zara";
let myAge = 19;
let myCity = "Cape Town";

let multilineString = `Hello, my name is ${myName}
I am ${myAge} years old
I live in ${myCity}
I love learning coding languages such as python and html`;

console.log("--- Multiline String with Template Literals ---");
console.log(multilineString);

// TODO: Create a function that uses template literals for HTML generation
function generateProfileCard(name, age, city, favouriteColour) {
  return `
    <div class="profile-card">
      <h2>${name}</h2>
      <p>Age: ${age}</p>
      <p>City: ${city}</p>
      <p>Favourite Colour: ${favouriteColour}</p>
      <p>${age >= 18 ? "Adult" : "Minor"}</p>
    </div>
  `;
}

console.log("\n--- HTML Generation with Template Literals ---");
console.log(generateProfileCard("Zara", 19, "Cape Town", "green"));
console.log(generateProfileCard("Layla", 15, "Johannesburg", "Purple"));

// TODO: Convert regular functions to arrow functions

// Regular function:
// function add(a, b) { return a + b; }
// Arrow function version:
const add = (a, b) => a + b;

// Regular function:
// function greet(name) { return "Hello " + name; }
// Arrow function version:
const greet = (name) => `Hello, ${name}! How are you?`;

// Regular function with one parameter, no brackets needed:
const square = (num) => num * num;

// Arrow function with no parameters:
const sayHi = () => "Hi there!";

// Arrow function with multiple lines - needs { } and return:
const checkAge = (age) => {
  if (age >= 18) {
    return `${age} - You are an adult`;
  } else {
    return `${age} - You are still a minor`;
  }
};

console.log("\n--- Regular Functions Converted to Arrow Functions ---");
console.log(`add(5, 3) = ${add(5, 3)}`);
console.log(greet("Zara"));
console.log(`square(4) = ${square(4)}`);
console.log(sayHi());
console.log(checkAge(19));
console.log(checkAge(15));

// TODO: Use arrow functions with array methods
let numbers = [1, 2, 3, 4, 5, 6];
let students = [
  { name: "Zara", age: 19, grade: 12 },
  { name: "Layla", age: 15, grade: 9 },
  { name: "Adam", age: 21, grade: college }
];

console.log("\n--- Arrow Functions with Array Methods ---");

// map - create a new array
let doubled = numbers.map((num) => num * 2);
console.log("Original:", numbers);
console.log("Doubled with map:", doubled);

// filter - keep only what matches
let evenNumbers = numbers.filter((num) => num % 2 === 0);
console.log("Even numbers with filter:", evenNumbers);

// forEach - do something for each item
console.log("Names with forEach:");
students.forEach((student) => console.log(`- ${student.name} is in grade ${student.grade}`));

// find - find one item
let foundStudent = students.find((student) => student.name === "Layla");
console.log("Found with find:", foundStudent);

// reduce - turn array into one value
let total = numbers.reduce((sum, num) => sum + num, 0);
console.log(`Total with reduce: ${total}`);