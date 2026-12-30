const fs = require("fs");

// //Create File
fs.writeFileSync("student.txt", "Name: Harsh Tyagi\nRoll No: 2500320100534")
console.log("File created successfully");

// //Read file
let data = fs.readFileSync("student.txt", "utf-8");
console.log("\nFile Content:");
console.log(data);

// //Update file
fs.appendFileSync("student.txt", "\nBranch: CSE");
console.log("\nFile updated successfully"); 

//Delete Files
fs.unlinkSync("student.txt")
console.log("File Deleted");
