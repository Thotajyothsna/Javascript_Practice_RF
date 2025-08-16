
    // Initial Array of Objects
    let users = [
      { id: 1, name: "Alice", age: 25, country: "India" },
      { id: 2, name: "Bob", age: 30, country: "USA" },
      { id: 3, name: "Charlie", age: 28, country: "UK" },
      { id: 4, name: "David", age: 35, country: "India" }
    ];

    console.log("Original Users:", users);

    // 1. Add Object
    users.push({ id: 5, name: "Eve", age: 22, country: "Canada" });
    console.log("After Adding:", users);

    // 2. Remove Object (filter out by id)
    users = users.filter(u => u.id !== 2);
    console.log("After Removing id=2:", users);

    // 3. Update Object (find by id and modify)
    let updateId = 3;
    users = users.map(u => u.id === updateId ? { ...u, age: 29, name: "Charlie Updated" } : u);
    console.log("After Updating id=3:", users);

    // 4. Find Object (get first match)
    let findUser = users.find(u => u.country === "India");
    console.log("Find First Indian:", findUser);

    // 5. Filter Objects (all Indians)
    let indians = users.filter(u => u.country === "India");
    console.log("All Indians:", indians);

    // 6. Map Objects (get names only)
    let names = users.map(u => u.name);
    console.log("Names:", names);

    // 7. Sort Objects (by age ascending)
    let sortedByAge = [...users].sort((a, b) => a.age - b.age);
    console.log("Sorted by Age Asc:", sortedByAge);

    // 8. Sort Objects (by name descending)
    let sortedByNameDesc = [...users].sort((a, b) => b.name.localeCompare(a.name));
    console.log("Sorted by Name Desc:", sortedByNameDesc);

    // 9. Reduce Objects (sum of ages)
    let totalAge = users.reduce((sum, u) => sum + u.age, 0);
    console.log("Total Age:", totalAge);

    // 10. Some & Every
    console.log("Any under 25?", users.some(u => u.age < 25));
    console.log("All above 20?", users.every(u => u.age > 20));

    // 11. Destructure in loops
    users.forEach(({ id, name, age }) => {
      console.log(`User ${id}: ${name}, Age: ${age}`);
    });

    // 12. Grouping by Country
    let grouped = users.reduce((acc, u) => {
      acc[u.country] = acc[u.country] || [];
      acc[u.country].push(u);
      return acc;
    }, {});
    console.log("Grouped by Country:", grouped);

    // 13. Delete property from object in array
    users = users.map(u => {
      let { country, ...rest } = u;
      return rest;
    });
    console.log("After Deleting country property:", users);

    // 14. Merge two object arrays
    let moreUsers = [
      { id: 6, name: "Frank", age: 26, country: "Germany" },
      { id: 7, name: "Grace", age: 32, country: "France" }
    ];
    let merged = [...users, ...moreUsers];
    console.log("Merged Users:", merged);
  