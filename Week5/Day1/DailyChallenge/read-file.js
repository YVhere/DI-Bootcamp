// Require the fs module
const fs = require("fs");

// Function that reads file-data.txt and displays its content
function readFileContent() {
    const content = fs.readFileSync("./files/file-data.txt", "utf8");
    console.log("Content of file-data.txt:");
    console.log(content);
}

// Export the function
module.exports = readFileContent;