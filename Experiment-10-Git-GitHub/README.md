# Experiment 10: Version Control and GitHub Submission

- **Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim

Initialize and manage a Git repository, exclude secrets and dependencies using `.gitignore`, document project setup and API endpoints in `README.md`, and push the MongoDB & Express REST API project cleanly to GitHub.

## Repository Structure

The Express + MongoDB REST API (`Experiment-09-REST-API/`) is maintained inside this repository alongside all 12 experiments:

```text
FSD_SEM-3-ELCE-A-/
├── README.md
├── .gitignore
├── Experiment-09-REST-API/
│   ├── models/Student.js
│   ├── routes/students.js
│   ├── server.js
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
└── output/
```

## Git Workflow Used

```bash
git init -b main
git remote add origin https://github.com/kunalkumar10297-alt/FSD_SEM-3-ELCE-A-.git
git add .
git commit -m "Experiment 09: REST API using Express and MongoDB"
git push -u origin main
```

## API Endpoint Documentation Summary

| Method | Endpoint | Purpose | Status |
| :--- | :--- | :--- | :---: |
| `POST` | `/students` | Add a new student document | `201 Created` |
| `GET` | `/students` | List all student documents | `200 OK` |
| `PUT` | `/students/:id` | Update a student by ObjectId | `200 OK` / `400` / `404` |
| `DELETE` | `/students/:id` | Delete a student by ObjectId | `200 OK` / `400` / `404` |

## Secret & Dependency Protection Verification

- `.gitignore` excludes `node_modules/`, `.env`, `*.env`, `dist/`, logs, and local DB folders.
- Only `.env.example` (containing placeholder variable names) is tracked in Git.
- Verified with `git ls-files` that no `.env` or `node_modules` files are committed.

## Result

The Express & MongoDB project and all workshop experiments are pushed to [FSD_SEM-3-ELCE-A-](https://github.com/kunalkumar10297-alt/FSD_SEM-3-ELCE-A-) with experiment-by-experiment commits, clean folder structure, `.gitignore`, and `README.md`.

## Output Screenshot

![Experiment 10 Output](../output/Experiment-10.png)
