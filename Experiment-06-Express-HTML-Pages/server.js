import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

async function sendHtmlPage(fileName, res) {
  try {
    const filePath = path.join(__dirname, "public", fileName);
    const content = await readFile(filePath, "utf8");
    res.status(200).set("Content-Type", "text/html; charset=utf-8").send(content);
  } catch (error) {
    console.error(`Error reading ${fileName}:`, error.message);
    res.status(500).set("Content-Type", "text/plain").send("Internal Server Error");
  }
}

app.get("/", (req, res) => sendHtmlPage("index.html", res));
app.get("/about", (req, res) => sendHtmlPage("about.html", res));
app.get("/contact", (req, res) => sendHtmlPage("contact.html", res));

// Unknown routes handler
app.use((req, res) => {
  res
    .status(404)
    .set("Content-Type", "text/html; charset=utf-8")
    .send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>404 - Page Not Found</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 0; background: #0f172a; color: #e2e8f0; display: grid; place-items: center; min-height: 100vh; }
    .card { background: #1e293b; border: 1px solid #334155; padding: 2.5rem 3rem; border-radius: 14px; text-align: center; max-width: 520px; }
    h1 { color: #f87171; margin: 0 0 0.5rem; font-size: 2.2rem; }
    p { color: #94a3b8; }
    a { display: inline-block; margin-top: 1.25rem; color: #38bdf8; text-decoration: none; font-weight: 600; }
  </style>
</head>
<body>
  <div class="card">
    <h1>404 - Page not found</h1>
    <p>The requested route <code>${req.path}</code> does not exist.</p>
    <a href="/">Go back Home</a>
  </div>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}`);
});
