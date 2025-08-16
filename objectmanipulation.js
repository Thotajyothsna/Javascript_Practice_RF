
    // ------------------------------
    // Object Creation
    // ------------------------------
    const person = {
      name: "Alice",
      age: 25,
      country: "India"
    };
    console.log("Original Object:", person);

    // ------------------------------
    // Reading properties
    // ------------------------------
    console.log("Name:", person.name);
    console.log("Age:", person["age"]);

    // ------------------------------
    // Updating properties
    // ------------------------------
    person.age = 26;
    console.log("Updated Age:", person.age);

    // ------------------------------
    // Adding properties
    // ------------------------------
    person.gender = "Female";
    console.log("After Adding Gender:", person);

    // ------------------------------
    // Deleting properties
    // ------------------------------
    delete person.country;
    console.log("After Deleting Country:", person);

    // ------------------------------
    // Checking properties
    // ------------------------------
    console.log("Has 'name'?", "name" in person);       // true
    console.log("Has 'country'?", person.hasOwnProperty("country")); // false

    // ------------------------------
    // Looping through object
    // ------------------------------
    for (let key in person) {
      console.log(`Key: ${key}, Value: ${person[key]}`);
    }

    // ------------------------------
    // Object.keys, Object.values, Object.entries
    // ------------------------------
    console.log("Keys:", Object.keys(person)); 
    console.log("Values:", Object.values(person)); 
    console.log("Entries:", Object.entries(person));

    // ------------------------------
    // Copying object (Shallow Copy)
    // ------------------------------
    const copy1 = Object.assign({}, person);
    const copy2 = { ...person };
    console.log("Copy using assign:", copy1);
    console.log("Copy using spread:", copy2);

    // ------------------------------
    // Nested object and Deep Copy
    // ------------------------------
    const student = {
      name: "Bob",
      scores: {
        math: 90,
        science: 85
      }
    };
    // Shallow Copy
    const shallow = { ...student };
    shallow.scores.math = 100;
    console.log("Shallow Copy Affects Original:", student.scores.math); // 100

    // Deep Copy
    const deep = JSON.parse(JSON.stringify(student));
    deep.scores.math = 50;
    console.log("Deep Copy (Original Unchanged):", student.scores.math); // 100

    // ------------------------------
    // Object.freeze (Immutable object)
    // ------------------------------
    const obj1 = { lang: "JS" };
    Object.freeze(obj1);
    obj1.lang = "Python"; // won't change
    console.log("Freeze Example:", obj1);

    // ------------------------------
    // Object.seal (can update, but not add/remove keys)
    // ------------------------------
    const obj2 = { car: "BMW" };
    Object.seal(obj2);
    obj2.car = "Audi";   // allowed
    obj2.year = 2023;    // not allowed
    delete obj2.car;     // not allowed
    console.log("Seal Example:", obj2);

    // ------------------------------
    // Merging objects
    // ------------------------------
    const o1 = { a: 1, b: 2 };
    const o2 = { b: 3, c: 4 };
    const merged = { ...o1, ...o2 }; // spread
    console.log("Merged Object:", merged); // {a:1, b:3, c:4}

    // ------------------------------
    // Object Destructuring
    // ------------------------------
    const employee = { id: 101, dept: "IT", salary: 5000 };
    const { id, dept } = employee;
    console.log("Destructuring -> ID:", id, "Dept:", dept);

    // ------------------------------
    // Computed property names
    // ------------------------------
    const keyName = "framework";
    const obj3 = {
      [keyName]: "React"
    };
    console.log("Computed Property:", obj3);

    // ------------------------------
    // Optional Chaining
    // ------------------------------
    const company = { name: "TechCorp", address: { city: "Delhi" } };
    console.log("City:", company.address?.city); 
    console.log("Pincode:", company.address?.pincode ?? "Not Available");

    // ------------------------------
    // Object.fromEntries
    // ------------------------------
    const arr = [["x", 10], ["y", 20]];
    const obj4 = Object.fromEntries(arr);
    console.log("From Entries:", obj4);
