# Experiment 11: Dockerizing a Node.js and MongoDB Application *(Value Added)*

- **Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim

Write a `Dockerfile` and `.dockerignore` for a Node.js + MongoDB REST API, build a Docker image, and run the application inside a container using environment variables.

## Files

- `Dockerfile` — Uses `node:20-alpine`, installs production dependencies, exposes port `3000`, and starts `server.js`.
- `.dockerignore` — Excludes `node_modules`, `.env`, `.git`, and logs.
- `docker-compose.yml` — Runs both `mongo:7` and the Node.js API container together.
- `.env.example` — Environment variable template (no real credentials).

## Steps to Run (with Docker Desktop installed)

### Option A: Single Container (using local MongoDB or Atlas)

```bash
cd Experiment-11-Docker
npm install --package-lock-only
docker build -t fsd-student-api .
docker run --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" fsd-student-api
```

Check status & logs:

```bash
docker ps
docker logs student-api
docker stop student-api
docker rm student-api
```

### Option B: Docker Compose (Node.js + MongoDB)

```bash
docker compose up --build
```

## Notes

- Never put real database credentials inside `Dockerfile` or commit `.env` to GitHub.
- On the current development machine, Docker Desktop is not installed (requires Windows admin privileges + WSL2 + reboot), so the Dockerfile, `.dockerignore`, `docker-compose.yml`, and Node.js API endpoints are prepared and verified with local MongoDB; run the `docker build` / `docker run` commands above on a machine with Docker Desktop to capture container screenshots.

## Output Screenshot

![Experiment 11 Verification](../output/Experiment-11.png)
