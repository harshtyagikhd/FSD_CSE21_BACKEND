# Assignment 2 – RESTful API with Express and MongoDB (CRUD)

- **Name:** Harsh Tyagi
- **Roll Number:** 2500320100534
- **Class / Section:** CSE-21
- **GitHub Repository:** https://github.com/harshtyagikhd/FSD_CSE21_BACKEND

## Objective
Develop REST API endpoints to create, read, update, and delete student records in MongoDB using Express and Mongoose.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/students` | Add a student |
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get one student by ID |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## Technologies & Packages Used
- Node.js
- Express (`express`)
- MongoDB & Mongoose (`mongoose`)

## How to Run
1. Ensure MongoDB is running locally at `mongodb://127.0.0.1:27017/StudentDB` (or set `MONGODB_URI`).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Test endpoints at `http://localhost:5000/students` using Postman or Thunder Client.

### Sample JSON Body (`POST` / `PUT`)
```json
{
  "name": "Harsh Tyagi",
  "email": "harshtyagikhd@gmail.com",
  "rollno": 2500320100534
}
```

## Screenshots
_Attach Postman / Thunder Client API testing screenshots here._
