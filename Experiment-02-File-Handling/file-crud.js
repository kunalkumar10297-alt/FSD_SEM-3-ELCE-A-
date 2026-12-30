import { mkdir, writeFile, readFile, appendFile, readdir, unlink, rmdir } from "fs/promises";
import path from "path";

const fileName = "notes.txt";
const dirName = "demo-dir";
const nestedFile = path.join(dirName, "info.txt");

async function runFileAndDirCRUD() {
  try {
    // --- File CRUD Operations ---
    // CREATE
    await writeFile(fileName, "FSD Workshop-I\n", "utf8");
    console.log("File created.");

    // READ
    const originalContent = await readFile(fileName, "utf8");
    console.log("Original content:");
    console.log(originalContent.trimEnd());

    // UPDATE (append)
    await appendFile(fileName, "Learning Node.js file system module.\n", "utf8");
    const updatedContent = await readFile(fileName, "utf8");
    console.log("\nUpdated content:");
    console.log(updatedContent.trimEnd());

    // DELETE
    await unlink(fileName);
    console.log("\nFile deleted.");
    console.log("Verification: notes.txt is no longer present after the program completes.");

    // --- Directory CRUD Operations ---
    console.log("\n--- Directory CRUD Operations ---");
    // CREATE directory
    await mkdir(dirName, { recursive: true });
    console.log(`Directory created: ${dirName}`);

    // Create a file inside the directory and READ directory contents
    await writeFile(nestedFile, "Inside demo-dir", "utf8");
    const entries = await readdir(dirName);
    console.log(`Directory contents of ${dirName}:`, entries);

    // DELETE nested file and directory
    await unlink(nestedFile);
    await rmdir(dirName);
    console.log(`Directory deleted: ${dirName}`);
  } catch (error) {
    console.error("File system error:", error.message);
  }
}

runFileAndDirCRUD();
