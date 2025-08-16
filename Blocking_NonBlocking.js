console.clear();

console.log("=== Blocking Example ===");
let start = Date.now();
while (Date.now() - start < 2000) {} // Blocks for 2s
console.log("Finished blocking");

console.log("\n=== Non-Blocking Example ===");
setTimeout(() => console.log("Non-blocking task done"), 2000);
console.log("Continuing without waiting");
