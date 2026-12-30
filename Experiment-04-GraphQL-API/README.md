# Experiment 4: Building a Basic GraphQL API

- **Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim

Set up a basic GraphQL API using `graphql` and `express-graphql` with Express integration, supporting queries for all students and a single student by ID.

## Steps to Run

```bash
cd Experiment-04-GraphQL-API
npm install
node server.js
```

Open `http://localhost:4000/graphql` in a browser and execute:

```graphql
query {
  students { id name age branch }
}
```

Single-student query:

```graphql
query {
  student(id: "1") { name branch }
}
```

## Result

The Express server exposes the `/graphql` endpoint with GraphiQL enabled and returns only the requested fields in JSON format for both `students` and `student(id)` queries.

## Output Screenshot

![Experiment 04 Output](../output/Experiment-04.png)
