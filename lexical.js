console.clear();
console.log("=== LEXICAL SCOPING - COMPLETE GUIDE ===");

/*
  1. Basic lexical scope
*/
console.log("\n1. Basic Lexical Scope");
function outer() {
    let outerVar = "Outer";
    function inner() {
        console.log(outerVar);
    }
    inner();
}
outer();

/*
  2. Nested lexical scope
*/
console.log("\n2. Nested Scope");
function first() {
    let a = "A";
    function second() {
        let b = "B";
        function third() {
            console.log(a, b);
        }
        third();
    }
    second();
}
first();

/*
  3. No access to inner scope
*/
console.log("\n3. No Access to Inner Scope");
function outerFunc() {
    let hidden = "Secret";
}
try {
    console.log(hidden);
} catch (err) {
    console.log(err.message);
}
