console.clear();
console.log("=== CLOSURES - COMPLETE GUIDE ===");

/*
  1. Basic closure
*/
console.log("\n1. Basic Closure");
function outer() {
    let count = 0;
    return function inner() {
        count++;
        console.log(count);
    };
}
const counter = outer();
counter();
counter();

/*
  2. Closure with parameters
*/
console.log("\n2. Closure with Parameters");
function multiplier(x) {
    return function(y) {
        return x * y;
    };
}
const double = multiplier(2);
console.log(double(5));
console.log(double(10));

/*
  3. Closure for private variables
*/
console.log("\n3. Private Variables");
function secretHolder() {
    let secret = "Hidden";
    return {
        getSecret: () => secret,
        setSecret: (newSecret) => secret = newSecret
    };
}
const mySecret = secretHolder();
console.log(mySecret.getSecret());
mySecret.setSecret("New secret");
console.log(mySecret.getSecret());

/*
  4. Closure in loops (var vs let)
*/
console.log("\n4. Closure in Loops");
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log("var i:", i), 100);
}
for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let j:", j), 100);
}

/*
  5. Function factory with closure
*/
console.log("\n5. Function Factory");
function adder(a) {
    return function(b) {
        return a + b;
    };
}
const add5 = adder(5);
console.log(add5(3));
