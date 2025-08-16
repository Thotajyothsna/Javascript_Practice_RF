console.clear();
console.log("=== STRING METHODS - COMPLETE GUIDE ===");

let str = "Hello World";

// 1. length
console.log("\n1. length");
console.log(str.length); // 11

// 2. charAt
console.log("\n2. charAt()");
console.log(str.charAt(0)); // "H"
console.log(str.charAt(4)); // "o"

// 3. at()
console.log("\n3. at()");
console.log(str.at(0));  // "H"
console.log(str.at(-1)); // "d"

// 4. charCodeAt
console.log("\n4. charCodeAt()");
console.log("A".charCodeAt(0)); // 65

// 5. slice
console.log("\n5. slice()");
console.log(str.slice(0, 5)); // "Hello"
console.log(str.slice(-5));   // "World"

// 6. substring
console.log("\n6. substring()");
console.log(str.substring(0, 5)); // "Hello"
console.log(str.substring(5, 0)); // "Hello" (swapped)

// 7. substr (deprecated but works)
console.log("\n7. substr()");
console.log(str.substr(0, 5)); // "Hello"

// 8. toUpperCase / toLowerCase
console.log("\n8. toUpperCase / toLowerCase");
console.log(str.toUpperCase()); // "HELLO WORLD"
console.log(str.toLowerCase()); // "hello world"

// 9. trim, trimStart, trimEnd
console.log("\n9. trim()");
let spaced = "   hello   ";
console.log(spaced.trim());      // "hello"
console.log(spaced.trimStart()); // "hello   "
console.log(spaced.trimEnd());   // "   hello"

// 10. repeat
console.log("\n10. repeat()");
console.log("Hi ".repeat(3)); // "Hi Hi Hi "

// 11. replace, replaceAll
console.log("\n11. replace / replaceAll");
let pets = "I love cats";
console.log(pets.replace("cats", "dogs")); // "I love dogs"
let repeated = "one one one";
console.log(repeated.replaceAll("one", "two")); // "two two two"

// 12. split
console.log("\n12. split()");
let csv = "a,b,c";
console.log(csv.split(",")); // ["a", "b", "c"]

// 13. includes
console.log("\n13. includes()");
console.log(str.includes("World")); // true

// 14. startsWith / endsWith
console.log("\n14. startsWith / endsWith");
console.log(str.startsWith("Hello")); // true
console.log(str.endsWith("World"));   // true

// 15. indexOf / lastIndexOf
console.log("\n15. indexOf / lastIndexOf");
let sentence = "Hello World Hello";
console.log(sentence.indexOf("Hello"));     // 0
console.log(sentence.lastIndexOf("Hello")); // 12

// 16. match / matchAll
console.log("\n16. match / matchAll");
let text = "test1 test2";
console.log(text.match(/\d/g)); // ["1", "2"]
for (let match of text.matchAll(/\d/g)) {
    console.log(match[0]); // "1", "2"
}

// 17. padStart / padEnd
console.log("\n17. padStart / padEnd");
let numStr = "5";
console.log(numStr.padStart(3, "0")); // "005"
console.log(numStr.padEnd(3, "*"));   // "5**"

console.log("\n=== END OF STRING METHODS ===");
