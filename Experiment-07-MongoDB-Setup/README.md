# Experiment 7: MongoDB Database and Collection Setup

- **Course Outcome:** CO4 | **Knowledge Level:** K3

## Aim

Connect to MongoDB locally (or via Atlas), create a database named `studentDB` with a collection named `students`, insert a sample student document, and verify persistence.

## Steps to Run

1. Start MongoDB locally (or obtain your Atlas connection string — never commit credentials).
2. Run the setup script using `mongosh`:

```bash
cd Experiment-07-MongoDB-Setup
mongosh --file setup.js
```

Or interactively in `mongosh`:

```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({ rollNo: "CSE001", name: "Aarav Sharma", age: 20, branch: "CSE" })
show dbs
show collections
db.students.find()
```

## Result

The `studentDB` database and `students` collection are created, one sample student document is inserted, and `studentDB` appears in the database list.

## Output Screenshot

![Experiment 07 Output](../output/Experiment-07.png)
