console.log("=== 1. Function Hoisting ===");
sayHello(); // ✅ Works
function sayHello() {
    console.log("Hello!");
}

console.log("\n=== 2. Function Expression with var ===");
try {
    sayHi(); //  TypeError
} catch (e) {
    console.log(e);
}
var sayHi = function() {
    console.log("Hi!");
};

console.log("\n=== 3. var Hoisting ===");
console.log(a); // undefined
var a = 5;
console.log(a); // 5

console.log("\n=== 4. let & const Hoisting ===");
try {
    console.log(b); //  ReferenceError
} catch (e) {
    console.log(e);
}
let b = 10;

try {
    console.log(c); //  ReferenceError
} catch (e) {
    console.log(e);
}
const c = 15;

console.log("\n=== 5. Hoisting Inside Function ===");
function test() {
    console.log(x); // undefined
    var x = 2;
    console.log(x); // 2
}
test();

console.log("\n=== 6. Multiple var Declarations ===");
var d = 1;
function example() {
    console.log(d); // undefined
    var d = 2;
}
example();

console.log("\n=== 7. Arrow Function Hoisting ===");
try {
    greet(); //  ReferenceError
} catch (e) {
    console.log(e);
}
let greet = () => console.log("Hello from arrow function!");

console.log("\n=== 8. Class Hoisting ===");
try {
    let obj = new MyClass(); //  ReferenceError
} catch (e) {
    console.log(e);
}
class MyClass {
    constructor() {
        console.log("Class created!");
    }
}

console.log("\n=== 9. var vs let in Loops ===");
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log("var:", i), 100);
}
for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log("let:", j), 100);
}

console.log("\n=== 10. Function Overwrite via Hoisting ===");
console.log(testFunc()); // 2
function testFunc() { return 1; }
function testFunc() { return 2; }
