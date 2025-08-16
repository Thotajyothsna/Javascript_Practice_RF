console.clear();
console.log("=== CALLBACKS - COMPLETE GUIDE ===");

/*
  1. Basic callback
*/
console.log("\n1. Basic Callback");
function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}
greet("Jyothsna", () => console.log("Callback called!"));

/*
  2. Callback with parameters
*/
console.log("\n2. Callback with Parameters");
function processUserInput(callback) {
    const name = "User";
    callback(name);
}
processUserInput((name) => console.log("Processed for", name));

/*
  3. Asynchronous callback
*/
console.log("\n3. Asynchronous Callback");
setTimeout(() => console.log("Async callback executed"), 500);

/*
  4. Callback Hell
*/
console.log("\n4. Callback Hell");
setTimeout(() => {
    console.log("First step");
    setTimeout(() => {
        console.log("Second step");
        setTimeout(() => {
            console.log("Third step");
        }, 500);
    }, 500);
}, 500);
