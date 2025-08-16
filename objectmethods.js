// -------------------- OBJECT METHODS --------------------
console.log("=== OBJECT METHODS ===");

const person = {
  name: "Alice",
  age: 25,
  country: "India"
};

// Object.keys() → Returns all keys
console.log("Object.keys:", Object.keys(person)); // ["name","age","country"]

// Object.values() → Returns all values
console.log("Object.values:", Object.values(person)); // ["Alice",25,"India"]

// Object.entries() → Returns key-value pairs as array
console.log("Object.entries:", Object.entries(person)); 
// [["name","Alice"],["age",25],["country","India"]]

// Object.assign() → Copy properties into a new object
const objCopy = Object.assign({}, person, { gender: "Female" });
console.log("Object.assign:", objCopy);

// Object.freeze() → Prevents modification
const frozen = Object.freeze({ lang: "JS" });
frozen.lang = "Python"; // Won't change
console.log("Object.freeze:", frozen);

// Object.seal() → Allows modifying existing properties but no adding/removing
const sealed = Object.seal({ car: "BMW" });
sealed.car = "Audi"; // ✅ allowed
sealed.model = 2024; // ❌ not allowed
console.log("Object.seal:", sealed);

// Object.hasOwnProperty() → Check if key exists
console.log("Has 'age':", person.hasOwnProperty("age")); // true

// Object.create() → Creates a new object with prototype
const protoObj = { greet: function() { return "Hello"; } };
const newObj = Object.create(protoObj);
console.log("Object.create:", newObj.greet());

// Object.getOwnPropertyNames()
console.log("Object.getOwnPropertyNames:", Object.getOwnPropertyNames(person));


// -------------------- OBJECT ARRAY METHODS --------------------
console.log("\n=== OBJECT ARRAY METHODS ===");

const users = [
  { id: 1, name: "Alice", age: 25 },
  { id: 2, name: "Bob", age: 30 },
  { id: 3, name: "Charlie", age: 28 },
  { id: 4, name: "David", age: 35 }
];

// forEach → loop through
users.forEach(u => console.log("forEach:", u.name));

// map → transform
const names = users.map(u => u.name);
console.log("map (names):", names);

// filter → filter by condition
const ageAbove28 = users.filter(u => u.age > 28);
console.log("filter (age > 28):", ageAbove28);

// find → first match
const findBob = users.find(u => u.name === "Bob");
console.log("find (Bob):", findBob);

// some → check if any matches
console.log("some (age > 32):", users.some(u => u.age > 32)); // true

// every → check if all match
console.log("every (age > 20):", users.every(u => u.age > 20)); // true

// reduce → accumulate
const totalAge = users.reduce((sum, u) => sum + u.age, 0);
console.log("reduce (total age):", totalAge);

// sort → sort by age ascending
const sortedAsc = [...users].sort((a, b) => a.age - b.age);
console.log("sort ascending:", sortedAsc);

// sort → sort by age descending
const sortedDesc = [...users].sort((a, b) => b.age - a.age);
console.log("sort descending:", sortedDesc);

// findIndex → get index of object
const bobIndex = users.findIndex(u => u.name === "Bob");
console.log("findIndex (Bob):", bobIndex);

// some advanced: groupBy (manual using reduce)
const grouped = users.reduce((acc, user) => {
  (acc[user.age > 28 ? "Above28" : "Below28"] ||= []).push(user);
  return acc;
}, {});
console.log("groupBy age > 28:", grouped);
