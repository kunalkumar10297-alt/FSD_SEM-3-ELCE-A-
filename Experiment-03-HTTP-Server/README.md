# Experiment 3: Creating a Basic HTTP Server Using Node.js

- **Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim

Create a basic HTTP server using `http.createServer()`, respond with `"Hello World"`, and return appropriate response headers and status code (`200 OK`).

## Steps to Run

```bash
cd Experiment-03-HTTP-Server
node server.js
```

Open `http://localhost:3000` in a browser or Postman, and inspect the response status code (`200 OK`), `Content-Type: text/plain; charset=utf-8`, and custom `X-Workshop: FSD-Workshop-I` header.

## Result

The Node.js HTTP server successfully listens on port `3000` and returns `"Hello World"` with HTTP status `200 OK`, `Content-Type: text/plain; charset=utf-8`, and `X-Workshop: FSD-Workshop-I`.

## Output Screenshot

![Experiment 03 Output](../output/Experiment-03.png)
