# Experiment 4 — Basic GraphQL API (`express-graphql`)

- **Name:** Harsh Tyagi | **Roll No:** 2500320100534 | **Class:** CSE-21

Sets up a GraphQL API with GraphiQL enabled using `express@4`, `graphql@15`, and `express-graphql@0.12`.

## Run
```bash
npm install
npm start
# Open http://localhost:4000/graphql
```

## Sample Queries
```graphql
{ hello }
{ students { id name course age } }
{ student(id: "1") { name course } }
mutation { addStudent(name: "Aman", course: "CSE", age: 21) { id name course age } }
```
