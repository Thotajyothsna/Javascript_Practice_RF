console.clear();
console.log("=== ARRAY METHODS - COMPLETE GUIDE ===");

const arr = [1, 2, 3, 4, 5];
console.log("Original Array:", arr);

/*
  1. forEach() - Runs a function on each element (does NOT return new array)
*/
console.log("\n1. forEach()");
arr.forEach((num, index) => {
    console.log(`Index ${index}: ${num}`);
});

/*
  2. map() - Creates new array with transformed elements
*/
console.log("\n2. map()");
const doubled = arr.map(num => num * 2);
console.log("Doubled:", doubled);

/*
  3. filter() - Creates new array with elements that pass a condition
*/
console.log("\n3. filter()");
const evens = arr.filter(num => num % 2 === 0);
console.log("Evens:", evens);

/*
  4. reduce() - Reduces array to a single value
*/
console.log("\n4. reduce()");
const sum = arr.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);

/*
  5. find() - Returns first element that matches condition
*/
console.log("\n5. find()");
const firstEven = arr.find(num => num % 2 === 0);
console.log("First even:", firstEven);

/*
  6. findIndex() - Returns index of first match
*/
console.log("\n6. findIndex()");
const indexOfFirstEven = arr.findIndex(num => num % 2 === 0);
console.log("Index of first even:", indexOfFirstEven);

/*
  7. some() - Checks if at least one element matches condition
*/
console.log("\n7. some()");
console.log("Has number > 4?", arr.some(num => num > 4));

/*
  8. every() - Checks if all elements match condition
*/
console.log("\n8. every()");
console.log("All numbers > 0?", arr.every(num => num > 0));

/*
  9. includes() - Checks if array contains a value
*/
console.log("\n9. includes()");
console.log("Contains 3?", arr.includes(3));

/*
  10. indexOf() & lastIndexOf()
*/
console.log("\n10. indexOf & lastIndexOf");
const nums = [1, 2, 3, 2, 1];
console.log("Index of 2:", nums.indexOf(2));
console.log("Last index of 2:", nums.lastIndexOf(2));

/*
  11. push(), pop() - Add/remove from end
*/
console.log("\n11. push & pop");
let pushArr = [1, 2];
pushArr.push(3);
console.log("After push:", pushArr);
pushArr.pop();
console.log("After pop:", pushArr);

/*
  12. unshift(), shift() - Add/remove from start
*/
console.log("\n12. unshift & shift");
let shiftArr = [2, 3];
shiftArr.unshift(1);
console.log("After unshift:", shiftArr);
shiftArr.shift();
console.log("After shift:", shiftArr);

/*
  13. concat() - Merge arrays
*/
console.log("\n13. concat()");
const merged = arr.concat([6, 7, 8]);
console.log("Merged:", merged);

/*
  14. slice() - Returns shallow copy (does NOT change original)
*/
console.log("\n14. slice()");
console.log("Slice (1,4):", arr.slice(1, 4));
console.log("Original:", arr);

/*
  15. splice() - Add/remove at specific position (CHANGES original)
*/
console.log("\n15. splice()");
let spliceArr = [1, 2, 3, 4];
spliceArr.splice(2, 1, 99); // remove 1 at index 2, insert 99
console.log("After splice:", spliceArr);

/*
  16. reverse() - Reverses array in place
*/
console.log("\n16. reverse()");
let revArr = [1, 2, 3];
revArr.reverse();
console.log("Reversed:", revArr);

/*
  17. sort() - Sorts array in place
*/
console.log("\n17. sort()");
let sortArr = [5, 1, 4, 2];
sortArr.sort((a, b) => a - b); // ascending
console.log("Sorted ascending:", sortArr);

/*
  18. join() - Joins array into string
*/
console.log("\n18. join()");
console.log("Joined with '-':", arr.join('-'));

/*
  19. flat() - Flattens nested arrays
*/
console.log("\n19. flat()");
const nested = [1, [2, [3]]];
console.log("Flattened 1 level:", nested.flat());
console.log("Flattened Infinity:", nested.flat(Infinity));

/*
  20. flatMap() - Map + flat (1 level)
*/
console.log("\n20. flatMap()");
const words = ["hello", "world"];
console.log(words.flatMap(word => word.split('')));
