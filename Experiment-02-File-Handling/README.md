# Experiment 2: File Handling Using the Node.js `fs` Module

- **Course Outcome:** CO2 | **Knowledge Level:** K3

## Aim

Perform asynchronous create, read, update, and delete (CRUD) operations on files and directories using the promise-based Node.js `fs/promises` module with `try/catch` error handling.

## Steps to Run

```bash
cd Experiment-02-File-Handling
node file-crud.js
```

## Result

`notes.txt` is created, read, updated using `appendFile()`, read again, and deleted using `unlink()`. Directory CRUD is also demonstrated by creating `demo-dir`, adding a file, listing directory entries with `readdir()`, and removing both cleanly.

## Output Screenshot

![Experiment 02 Output](../output/Experiment-02.png)
