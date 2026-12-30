import express from "express";
import { graphqlHTTP } from "express-graphql";
import { buildSchema } from "graphql";

const PORT = process.env.PORT || 4000;

// Sample student records
const students = [
  { id: "1", name: "Aarav", age: 20, branch: "CSE" },
  { id: "2", name: "Diya", age: 21, branch: "IT" },
];

// GraphQL schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }
`);

// Resolver functions
const rootValue = {
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id) || null,
};

const app = express();

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue,
    graphiql: true,
  })
);

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
