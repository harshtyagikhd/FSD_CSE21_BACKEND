# Assignment 3 – Basic GraphQL API using Express

- **Name:** Harsh Tyagi
- **Roll Number:** 2500320100534
- **Class / Section:** CSE-21
- **GitHub Repository:** https://github.com/harshtyagikhd/FSD_CSE21_BACKEND

## Objective
Create a GraphQL API using Express with GraphiQL enabled to query and add student records (including the `addStudent` mutation extension).

## Technologies & Packages Used
- Node.js
- Express (`express@4`)
- GraphQL (`graphql@15`)
- Express GraphQL (`express-graphql@0.12`)

## How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open `http://localhost:4000/graphql` in your browser.

## Sample Queries & Mutation
```graphql
{ hello }

{ students { id name course } }

{ student(id: "1") { name course } }

mutation {
  addStudent(name: "Rohan", course: "CSE") {
    id
    name
    course
  }
}
```

## Screenshots
_Attach GraphiQL query and mutation screenshots here._
