const fs = require("fs");

// The directory to read ("." means the current directory)
const directory = ".";

// Read the list of files in the directory
const files = fs.readdirSync(directory);

console.log("Files in the directory:");
files.forEach((file) => {
    console.log("- " + file);
});