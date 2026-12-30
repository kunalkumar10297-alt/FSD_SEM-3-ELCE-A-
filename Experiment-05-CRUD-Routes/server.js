import http from "http";

const PORT = process.env.PORT || 3000;

let students = [
  { id: 1, name: "Aarav", age: 20 },
];

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data, null, 2));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      if (!body.trim()) {
        return reject(new Error("Request body is empty"));
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;
  const pathname = (url || "/").split("?")[0];

  try {
    // GET /students
    if (method === "GET" && pathname === "/students") {
      return sendJson(res, 200, students);
    }

    // POST /students
    if (method === "POST" && pathname === "/students") {
      let payload;
      try {
        payload = await readJsonBody(req);
      } catch (err) {
        return sendJson(res, 400, { error: err.message });
      }

      if (!payload.name || typeof payload.age !== "number" || payload.age <= 0) {
        return sendJson(res, 400, { error: "Valid name and positive numeric age are required" });
      }

      const newStudent = {
        id: Date.now(),
        name: String(payload.name).trim(),
        age: payload.age,
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    }

    // Match /students/:id
    const idMatch = pathname.match(/^\/students\/(\d+)$/);
    if (idMatch) {
      const id = Number(idMatch[1]);
      const index = students.findIndex((s) => s.id === id);

      // PUT /students/:id
      if (method === "PUT") {
        if (index === -1) {
          return sendJson(res, 404, { error: "Student not found" });
        }
        let payload;
        try {
          payload = await readJsonBody(req);
        } catch (err) {
          return sendJson(res, 400, { error: err.message });
        }

        if (payload.name !== undefined && !String(payload.name).trim()) {
          return sendJson(res, 400, { error: "Name cannot be empty" });
        }
        if (payload.age !== undefined && (typeof payload.age !== "number" || payload.age <= 0)) {
          return sendJson(res, 400, { error: "Age must be a positive number" });
        }

        students[index] = {
          ...students[index],
          ...(payload.name !== undefined ? { name: String(payload.name).trim() } : {}),
          ...(payload.age !== undefined ? { age: payload.age } : {}),
        };
        return sendJson(res, 200, students[index]);
      }

      // DELETE /students/:id
      if (method === "DELETE") {
        if (index === -1) {
          return sendJson(res, 404, { error: "Student not found" });
        }
        students.splice(index, 1);
        return sendJson(res, 200, { message: "Student deleted" });
      }
    }

    // Unrecognized route
    return sendJson(res, 404, { error: "Route not found" });
  } catch (err) {
    console.error("Server error:", err);
    return sendJson(res, 500, { error: "Internal server error" });
  }
});

server.listen(PORT, () => {
  console.log(`CRUD routing server running at http://localhost:${PORT}`);
});
