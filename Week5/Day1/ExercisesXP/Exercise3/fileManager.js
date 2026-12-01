const fs = require("fs");

// Read the content of a file
function readFile(fileName) {
    return fs.readFileSync(fileName, "utf8");
}

// Write content to a file
function writeFile(fileName, content) {
    fs.writeFileSync(fileName, content, "utf8");
}

// Export the functions using the CommonJS syntax
module.exports = { readFile, writeFile };