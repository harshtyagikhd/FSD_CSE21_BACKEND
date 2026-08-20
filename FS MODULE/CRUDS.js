// Perform CRUD operations
import fs from 'fs/promises';

const fileName = "student.txt";

// Create file
async function createFile() {
    try {
        await fs.writeFile(
            fileName,
            "Name : Harsh Tyagi\nClass : CSE - 21",
            "utf-8"
        );

        console.log("File created.....");
    }
    catch (err) {
        console.log("Error:", err.message);
    }
}

// Read file
async function readFile() {
    try {
        const data = await fs.readFile(fileName, "utf-8");

        console.log("\nFile Content:");
        console.log(data);
    }
    catch (err) {
        console.log("Error:", err.message);
    }
}

// Update file
async function updateFile() {
    try {
        await fs.appendFile(
            fileName,
            "\nCourse : B.Tech",
            "utf-8"
        );

        console.log("\nFile updated.....");
    }
    catch (err) {
        console.log("Error:", err.message);
    }
}

// Delete file
async function deleteFile() {
    try {
        await fs.unlink(fileName);

        console.log("\nFile Deleted...");
    }
    catch (err) {
        console.log("Error:", err.message);
    }
}

// Execute CRUD functions
async function main() {
    await createFile();   // CREATE
    await readFile();     // READ
    await updateFile();   // UPDATE
    await readFile();     // READ updated content
    await deleteFile();   // DELETE
}

main();