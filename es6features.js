console.clear();
console.log("=== ES6 (ECMAScript 2015) – COMPLETE PRACTICE GUIDE ===");

/* -----------------------------------------------------------
  1) let & const (block scope) + Temporal Dead Zone (TDZ)
----------------------------------------------------------- */
console.log("\n1) let & const + TDZ");
{
  let a = 1;         // block-scoped, can be reassigned
  const b = 2;       // block-scoped, cannot be reassigned (but objects can mutate)
  console.log("Inside block:", a, b);
}
// console.log(a, b); // ReferenceError: a/b not defined (outside the block)

try {
  console.log(xTDZ); // TDZ -> ReferenceError until initialized
  let xTDZ = 10;
} catch (e) {
  console.log("TDZ error (as expected):", e.message);
}

/* -----------------------------------------------------------
  2) Arrow Functions (short syntax + lexical `this`)
----------------------------------------------------------- */
console.log("\n2) Arrow Functions & lexical this");
// basic
const inc = n => n + 1;                 // implicit return
const add = (x, y) => x + y;
const makeObj = () => ({ ok: true });   // wrap object literal in ()

console.log("inc(5) =", inc(5));
console.log("add(2,3) =", add(2,3));
console.log("makeObj() =", makeObj());

// lexical `this` demo
const timer1 = {
  count: 0,
  tick() {
    setTimeout(function(){               // normal function has its own `this`
      // here `this` is window (browser) or undefined (strict), not `timer1`
      console.log("tick() with function, this.count:", this && this.count);
    }, 0);
  }
};
timer1.tick();

const timer2 = {
  count: 0,
  tick() {
    setTimeout(() => {                   // arrow captures outer `this` (timer2)
      this.count++;
      console.log("tick() with arrow, this.count:", this.count);
    }, 0);
  }
};
timer2.tick();

/* -----------------------------------------------------------
  3) Default Parameters
----------------------------------------------------------- */
console.log("\n3) Default Parameters");
function greet(name = "Guest", emoji = "🙂") {
  console.log(`Hello, ${name}! ${emoji}`);
}
greet();
greet("Jyothsna", "👋");

/* -----------------------------------------------------------
  4) Rest Parameters (...args) – collect remaining args
----------------------------------------------------------- */
console.log("\n4) Rest Parameters");
function sumAll(...nums) {
  return nums.reduce((t, n) => t + n, 0);
}
console.log("sumAll(1,2,3,4) =", sumAll(1,2,3,4));

/* -----------------------------------------------------------
  5) Spread Syntax (...) – expand arrays/objects
----------------------------------------------------------- */
console.log("\n5) Spread Syntax");
const base = [1, 2, 3];
const withMore = [...base, 4, 5];
console.log("Array spread:", withMore);

const o1 = { a: 1, b: 2 };
const o2 = { b: 20, c: 3 };
const mergedObj = { ...o1, ...o2 }; // latter props overwrite earlier
console.log("Object spread merged:", mergedObj);

/* -----------------------------------------------------------
  6) Destructuring (arrays & objects)
----------------------------------------------------------- */
console.log("\n6) Destructuring");
// Array
const arr = [10, 20, 30, 40];
const [first, , third, ...restArr] = arr; // skip second
console.log("Array destructuring:", first, third, restArr);

// Object
const user = { id: 1, name: "Alice", role: "admin" };
const { name, role, missing = "default", ...restObj } = user; // default + rest
console.log("Object destructuring:", name, role, missing, restObj);

// Renaming
const { role: userRole } = user;
console.log("Renamed role -> userRole:", userRole);

// Nested
const nested = { p: { q: 42 } };
const { p: { q } } = nested;
console.log("Nested q:", q);

/* -----------------------------------------------------------
  7) Template Literals (multiline + interpolation + tagged)
----------------------------------------------------------- */
console.log("\n7) Template Literals");
const who = "World";
const multi = `Hello
${who}!
2 + 3 = ${2 + 3}`;
console.log(multi);

// Simple tagged template: sanitize (toy example)
function tag(strings, ...values) {
  const safeVals = values.map(v => String(v).replaceAll("<", "&lt;"));
  return strings.reduce((out, s, i) => out + s + (safeVals[i] ?? ""), "");
}
const unsafe = "<b>bold</b>";
console.log(tag`Tagged: safe=${unsafe}`);

/* -----------------------------------------------------------
  8) Enhanced Object Literals (shorthand, computed, methods)
----------------------------------------------------------- */
console.log("\n8) Enhanced Object Literals");
const x = 7, y = 9;
const dynamicKey = "score";
const obj = {
  x, y,                            // shorthand properties
  sum() { return this.x + this.y; }, // concise method
  [dynamicKey]: 100               // computed property name
};
console.log("obj.sum():", obj.sum(), "obj.score:", obj.score);

/* -----------------------------------------------------------
  9) Classes (constructor, methods, getters/setters, static, extends)
----------------------------------------------------------- */
console.log("\n9) Classes");
class Person {
  constructor(name) { this._name = name; }
  get name() { return this._name; }  // getter
  set name(v) { this._name = v; }    // setter
  greet() { console.log(`Hi, I'm ${this._name}`); }
  static species() { return "Homo sapiens"; } // static method
}
const p = new Person("Bob");
p.greet();
console.log("Getter:", p.name);
p.name = "Robert";
console.log("Setter -> name:", p.name);
console.log("Static:", Person.species());

// Inheritance + super
class Employee extends Person {
  constructor(name, role) {
    super(name);
    this.role = role;
  }
  greet() {
    super.greet();
    console.log(`My role is ${this.role}`);
  }
}
new Employee("Carol", "Engineer").greet();

/* -----------------------------------------------------------
 10) Promises (then/catch), Promise.all, async/await (ES2017 note)
----------------------------------------------------------- */
console.log("\n10) Promises");
const delay = (ms, val, shouldReject=false) =>
  new Promise((res, rej) => setTimeout(() => shouldReject ? rej(val) : res(val), ms));

delay(200, "Resolved A")
  .then(v => { console.log("then A:", v); return delay(100, "B"); })
  .then(v => console.log("then B:", v))
  .catch(e => console.log("catch:", e))
  .finally(() => console.log("finally A/B done"));

Promise.all([ delay(150, "X"), delay(50, "Y") ])
  .then(vals => console.log("Promise.all:", vals));

(async () => {
  // async/await is ES2017, but pairs naturally with ES6 Promises
  try {
    const v = await delay(100, "awaited");
    console.log("async/await:", v);
  } catch (e) {
    console.log("async/await error:", e);
  }
})();

/* -----------------------------------------------------------
 11) Iterables & for...of (arrays, strings, maps, sets)
----------------------------------------------------------- */
console.log("\n11) Iterables & for...of");
for (const ch of "ES6") { process.stdout ? null : void 0; console.log("char:", ch); } // works in browser too

/* -----------------------------------------------------------
 12) Generators (function*) – produce sequences lazily
----------------------------------------------------------- */
console.log("\n12) Generators");
function* range(start, end, step = 1) {
  for (let i = start; i <= end; i += step) yield i;
}
const numsIt = range(1, 5);
console.log("First:", numsIt.next().value);
console.log("Rest:");
for (const n of numsIt) console.log(n); // continues from where it left off

/* -----------------------------------------------------------
 13) Symbols – unique identifiers, good for non-colliding keys
----------------------------------------------------------- */
console.log("\n13) Symbols");
const s1 = Symbol("id");
const s2 = Symbol("id");
console.log("Symbols unique:", s1 === s2); // false
const secretBag = { [s1]: 123 };
console.log("Access symbol key only if you have it:", secretBag[s1]);

/* -----------------------------------------------------------
 14) Map & Set (keyed collections)
----------------------------------------------------------- */
console.log("\n14) Map & Set");
// Map – keys can be any type
const m = new Map();
const keyObj = { k: 1 };
m.set("name", "Alice").set(keyObj, 99);
console.log("Map get 'name':", m.get("name"), "get keyObj:", m.get(keyObj));
console.log("Map size:", m.size);
for (const [k, v] of m) console.log("Map entry:", k, v);

// Set – unique values
const s = new Set([1,2,2,3]);
s.add(3).add(4);
console.log("Set has 2?", s.has(2), "size:", s.size);
console.log("Set values:");
for (const v of s) console.log(v);

/* -----------------------------------------------------------
 15) WeakMap & WeakSet (no strong refs; keys must be objects)
     (You can't iterate them; used for memory-safe caches)
----------------------------------------------------------- */
console.log("\n15) WeakMap & WeakSet");
const wm = new WeakMap();
const ws = new WeakSet();
let objKey = {};
wm.set(objKey, "private");
ws.add(objKey);
console.log("WeakMap has objKey?", wm.has(objKey), "| WeakSet has objKey?", ws.has(objKey));
objKey = null; // after this, the entry may be GC'd at some future time

/* -----------------------------------------------------------
 16) New Array helpers: Array.from, Array.of, find, findIndex
----------------------------------------------------------- */
console.log("\n16) Array helpers");
console.log("Array.of(1,2,3):", Array.of(1,2,3));
console.log("Array.from('abc'):", Array.from("abc")); // from iterable
const nums2 = [5, 12, 8, 130, 44];
console.log("find > 10:", nums2.find(n => n > 10));       // 12
console.log("findIndex > 10:", nums2.findIndex(n => n > 10)); // 1

/* -----------------------------------------------------------
 17) String additions: startsWith, endsWith, includes, repeat
----------------------------------------------------------- */
console.log("\n17) String additions");
const st = "Hello ES6";
console.log("startsWith('Hello'):", st.startsWith("Hello"));
console.log("endsWith('ES6'):", st.endsWith("ES6"));
console.log("includes('lo E'):", st.includes("lo E"));
console.log("repeat(2):", "ha".repeat(2));

/* -----------------------------------------------------------
 18) Object utilities: Object.assign, Object.is
----------------------------------------------------------- */
console.log("\n18) Object utilities");
const target = { a: 1 };
const source = { b: 2, a: 9 };
const assigned = Object.assign({}, target, source); // shallow copy/merge
console.log("Object.assign:", assigned); // a=9 overwrote

console.log("Object.is(NaN, NaN):", Object.is(NaN, NaN));       // true
console.log("NaN === NaN:", NaN === NaN);                       // false
console.log("Object.is(+0, -0):", Object.is(+0, -0));           // false
console.log("+0 === -0:", +0 === -0);                           // true

/* -----------------------------------------------------------
 19) Number additions: Number.isFinite, Number.isNaN, Number.isInteger
----------------------------------------------------------- */
console.log("\n19) Number additions");
console.log("Number.isFinite(5):", Number.isFinite(5));               // true
console.log("Number.isFinite('5'):", Number.isFinite("5"));           // false
console.log("Number.isNaN(NaN):", Number.isNaN(NaN));                 // true
console.log("isNaN('foo') (global):", isNaN("foo"));                  // true (coerces)
console.log("Number.isNaN('foo'):", Number.isNaN("foo"));             // false (no coerce)
console.log("Number.isInteger(3.0):", Number.isInteger(3.0));         // true
console.log("Number.isInteger(3.14):", Number.isInteger(3.14));       // false

console.log("\n=== END: ES6 PRACTICE ===");
