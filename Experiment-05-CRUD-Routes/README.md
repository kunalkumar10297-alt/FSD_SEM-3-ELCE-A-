# Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js

- **Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim

Create routes that handle `GET`, `POST`, `PUT`, and `DELETE` requests using the built-in Node.js `http` module with an in-memory student array, JSON parsing, validation, and proper HTTP status codes.

## Steps to Run

```bash
cd Experiment-05-CRUD-Routes
node server.js
```

Test using Postman or `curl`:

- `GET http://localhost:3000/students` → `200 OK`
- `POST http://localhost:3000/students` with `{"name":"Diya","age":21}` → `201 Created`
- `PUT http://localhost:3000/students/{id}` with `{"name":"Diya Sharma","age":22}` → `200 OK`
- `DELETE http://localhost:3000/students/{id}` → `200 OK`

> Note: In-memory records reset when the server restarts.

## Result

All four HTTP CRUD routes (`GET`, `POST`, `PUT`, `DELETE`) work correctly with JSON validation (`400 Bad Request`) and missing resource/route handling (`404 Not Found`).

## Output Screenshots

- ![GET](../output/Experiment-05-GET.png)
- ![POST](../output/Experiment-05-POST.png)
- ![PUT](../output/Experiment-05-PUT.png)
- ![DELETE](../output/Experiment-05-DELETE.png)
