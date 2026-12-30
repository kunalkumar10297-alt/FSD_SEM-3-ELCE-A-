# Experiment 12: Student Management System Using MERN, Docker and Render *(Value Added)*

- **Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim

Build a full-stack Student Management System using **React (Vite)**, **Express.js**, and **MongoDB (Mongoose)**, containerize it with **Docker**, and prepare deployment configuration for **Render**.

## Folder Structure

```text
Experiment-12-MERN-Student-System/
├── backend/
│   ├── models/Student.js
│   ├── server.js
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentList.jsx
│   │   ├── services/studentService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── nginx.conf
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env.example
│   └── package.json
├── docker-compose.yml
├── render.yaml
└── README.md
```

## API Endpoints

| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/health` | Health check (`{ "status": "ok" }`) | `200 OK` |
| `GET` | `/api/students` | Retrieve all students | `200 OK` |
| `POST` | `/api/students` | Add a new student | `201 Created` |
| `PUT` | `/api/students/:id` | Update a student | `200 OK` |
| `DELETE` | `/api/students/:id` | Delete a student | `200 OK` |

## Steps to Run Locally

### 1. Backend

```bash
cd Experiment-12-MERN-Student-System/backend
npm install
copy .env.example .env
node server.js
```

### 2. Frontend

```bash
cd Experiment-12-MERN-Student-System/frontend
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Docker Compose

```bash
cd Experiment-12-MERN-Student-System
docker compose up --build
```

## Deploy on Render

1. Push the repository to GitHub.
2. Create a Blueprint (using `render.yaml`) or separate **Web Service** (backend) and **Static Site** (frontend) on Render.
3. Set backend environment variables: `MONGODB_URI`, `CLIENT_ORIGIN`, and `PORT`.
4. Set frontend environment variable: `VITE_API_BASE_URL` (deployed backend URL), then rebuild/redeploy.

> Never put secrets in `VITE_*` variables because they are embedded into the client bundle.

## Result

The MERN Student Management System allows adding, viewing, and deleting student records persisted in MongoDB via the Express REST API, and includes Dockerfiles, `docker-compose.yml`, and `render.yaml` ready for containerization and Render deployment.

## Output Screenshots

- ![MERN Student Management System UI](../output/Experiment-12.png)
- ![MERN Backend API Verification](../output/Experiment-12-API.png)
