# Experiment 9: Developing a REST API Using Express and MongoDB

- **Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim

Create a REST API using Express.js, Mongoose, and `dotenv` connected to MongoDB supporting `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id` with validation and error handling.

## Project Structure

```text
Experiment-09-REST-API/
├── models/Student.js
├── routes/students.js
├── server.js
├── .env.example
├── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/` | API status check | `200 OK` |
| `POST` | `/students` | Create a new student | `201 Created` |
| `GET` | `/students` | Retrieve all students | `200 OK` |
| `PUT` | `/students/:id` | Update a student by ID | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by ID | `200 OK` |

## Steps to Run

```bash
cd Experiment-09-REST-API
npm install
copy .env.example .env
# Edit .env if using MongoDB Atlas (never commit .env!)
node server.js
```

## Result

The Express server connects to MongoDB before listening on port `3000`, validates requests with Mongoose schema rules, handles invalid IDs (`400`) and missing records (`404`), and persists CRUD operations in `studentDB.students`.

## Output Screenshot

![Experiment 09 Output](../output/Experiment-09.png)
