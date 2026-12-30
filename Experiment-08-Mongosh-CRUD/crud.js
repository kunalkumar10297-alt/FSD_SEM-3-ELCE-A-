// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run with: mongosh --file crud.js

const studentDb = db.getSiblingDB("studentDB");

// Reset collection for a clean, repeatable run
studentDb.students.drop();

// 1. CREATE: Insert five student records
print("=== insertMany() - Insert 5 students ===");
printjson(
  studentDb.students.insertMany([
    { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
    { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
    { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
    { rollNo: "CSE104", name: "Meera", age: 20, branch: "ELCE" },
    { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" },
  ])
);

// 2. READ: Find all records
print("\n=== find() - All students ===");
printjson(studentDb.students.find({}, { _id: 0 }).toArray());

// 3. READ with comparison operator: age > 20
print("\n=== find({ age: { $gt: 20 } }) ===");
printjson(studentDb.students.find({ age: { $gt: 20 } }, { _id: 0 }).toArray());

// 4. UPDATE: Change Diya's age using $set
print("\n=== updateOne() - Update CSE102 age to 22 using $set ===");
printjson(
  studentDb.students.updateOne(
    { rollNo: "CSE102" },
    { $set: { age: 22 } }
  )
);

print("\nUpdated document (CSE102):");
printjson(studentDb.students.findOne({ rollNo: "CSE102" }, { _id: 0 }));

// 5. DELETE: Delete one student (CSE104)
print("\n=== deleteOne() - Delete CSE104 ===");
printjson(studentDb.students.deleteOne({ rollNo: "CSE104" }));

// 6. Verify remaining records
print("\n=== Remaining student documents ===");
const remaining = studentDb.students.find({}, { _id: 0 }).toArray();
printjson(remaining);
print("Total remaining count: " + remaining.length);
