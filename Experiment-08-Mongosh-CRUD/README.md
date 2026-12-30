# Experiment 8: MongoDB CRUD Operations Using `mongosh`

- **Course Outcome:** CO4 | **Knowledge Level:** K3

## Aim

Perform insert, find (including `$gt`), update (using `$set`), and delete operations on `studentDB.students` using `mongosh`.

## Steps to Run

```bash
cd Experiment-08-Mongosh-CRUD
mongosh --file crud.js
```

## Result

Five student documents are inserted with `insertMany()`, students older than 20 are filtered with `{ age: { $gt: 20 } }`, `CSE102`'s age is updated to `22` using `$set`, and `CSE104` is deleted using `deleteOne()`, leaving four records in the collection.

## Output Screenshot

![Experiment 08 Output](../output/Experiment-08.png)
