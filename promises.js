console.clear();
console.log("=== PROMISES - COMPLETE GUIDE ===");

/*
  1. Basic promise
*/
console.log("\n1. Basic Promise");
let promise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("Done!"), 500);
});
promise.then(console.log);

/*
  2. Promise rejection
*/
console.log("\n2. Promise Rejection");
let failPromise = new Promise((_, reject) => {
    setTimeout(() => reject("Error occurred"), 500);
});
failPromise.catch(console.log);

/*
  3. Promise chaining
*/
console.log("\n3. Promise Chaining");
Promise.resolve(1)
    .then(x => x + 1)
    .then(x => x * 2)
    .then(console.log);

/*
  4. Promise.all
*/
console.log("\n4. Promise.all");
Promise.all([
    Promise.resolve("One"),
    Promise.resolve("Two")
]).then(console.log);

/*
  5. async/await
*/
console.log("\n5. async/await");
async function runAsync() {
    let result = await Promise.resolve("Async Result");
    console.log(result);
}
runAsync();
