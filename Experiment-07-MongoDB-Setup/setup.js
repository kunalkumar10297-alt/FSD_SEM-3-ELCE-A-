// Experiment 7: MongoDB Database and Collection Setup
// Run with: mongosh --file setup.js

const studentDb = db.getSiblingDB("studentDB");

// Reset collection if re-running for a clean lab demonstration
studentDb.students.drop();

print("Creating collection: students");
printjson(studentDb.createCollection("students"));

print("\nInserting sample student document:");
printjson(
  studentDb.students.insertOne({
    rollNo: "CSE001",
    name: "Aarav Sharma",
    age: 20,
    branch: "CSE",
  })
);

print("\nAvailable databases:");
printjson(studentDb.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));

print("\nCollections in studentDB:");
printjson(studentDb.getCollectionNames());

print("\nDocuments in studentDB.students:");
printjson(studentDb.students.find().toArray());
