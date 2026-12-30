import express from 'express';
import { graphqlHTTP } from 'express-graphql';
import { buildSchema } from 'graphql';

const app = express();
const PORT = 4000;

const students = [
  { id: '1', name: 'Harsh Tyagi', course: 'CSE-21', age: 20 },
  { id: '2', name: 'Riya', course: 'IT', age: 21 },
  { id: '3', name: 'Rahul', course: 'CSE', age: 22 },
];

const schema = buildSchema(`
  type Student {
    id: ID
    name: String
    course: String
    age: Int
  }

  type Query {
    hello: String
    students: [Student]
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, course: String!, age: Int!): Student
  }
`);

const root = {
  hello: () => 'Welcome to GraphQL API',
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id),
  addStudent: ({ name, course, age }) => {
    const newStudent = { id: String(students.length + 1), name, course, age };
    students.push(newStudent);
    return newStudent;
  },
};

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
