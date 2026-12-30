# Experiment 6: Express Server Serving Separate HTML Pages

- **Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim

Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the Node.js `fs/promises` module and returns a `404` response for unknown routes.

## Steps to Run

```bash
cd Experiment-06-Express-HTML-Pages
npm install
node server.js
```

Visit:

- `http://localhost:3000/` → `public/index.html` (`Home Page`)
- `http://localhost:3000/about` → `public/about.html` (`About Page`)
- `http://localhost:3000/contact` → `public/contact.html` (`Contact Page`)
- `http://localhost:3000/services` → `404 Page not found`

## Result

The Express server successfully reads and serves separate HTML files asynchronously for all three routes and returns HTTP `404` for unknown routes.

## Output Screenshots

- ![Home Page](../output/Experiment-06-Home.png)
- ![About Page](../output/Experiment-06-About.png)
- ![Contact Page](../output/Experiment-06-Contact.png)
- ![404 Page](../output/Experiment-06-404.png)
