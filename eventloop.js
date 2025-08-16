console.clear();
console.log("=== EVENT LOOP - COMPLETE GUIDE ===");

/*
  1. Basic sync vs async
*/
console.log("\n1. Sync vs Async");
console.log("Start");
setTimeout(() => console.log("Timeout callback"), 0);
console.log("End");

/*
  2. setTimeout vs setInterval order
*/
console.log("\n2. setTimeout vs setInterval");
setTimeout(() => console.log("setTimeout 1"), 100);
setInterval(() => console.log("setInterval runs every 300ms"), 300);

/*
  3. Microtasks (Promises) vs Macrotasks (setTimeout)
*/
console.log("\n3. Microtasks vs Macrotasks");
setTimeout(() => console.log("Macrotask - Timeout"), 0);
Promise.resolve().then(() => console.log("Microtask - Promise"));

/*
  4. Nested setTimeout
*/
console.log("\n4. Nested setTimeout");
setTimeout(() => {
    console.log("Outer timeout");
    setTimeout(() => console.log("Inner timeout"), 0);
}, 0);

/*
  5. Multiple Promises chain order
*/
console.log("\n5. Promise chaining order");
Promise.resolve()
    .then(() => console.log("Promise 1"))
    .then(() => console.log("Promise 2"));
Promise.resolve().then(() => console.log("Promise 3"));

/*
  6. Event loop in long tasks
*/
console.log("\n6. Blocking the event loop");
setTimeout(() => console.log("Will run after blocking"), 0);
let start = Date.now();
while (Date.now() - start < 1000) {} // Blocking
console.log("Done blocking");

/*
  7. process.nextTick (Node.js only)
*/
// Uncomment if running in Node.js
// process.nextTick(() => console.log("process.nextTick callback"));
