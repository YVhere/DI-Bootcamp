const fs = require("fs");

// Read the content from source.txt
const content = fs.readFileSync("source.txt", "utf8");

// Write the same content to destination.txt
fs.writeFileSync("destination.txt", content, "utf8");

console.log("The content of source.txt was copied to destination.txt");