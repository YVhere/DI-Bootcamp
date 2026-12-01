// Import the functions from the fileManager.js module
const { readFile, writeFile } = require("./fileManager.js");

// Read the content of "Hello World.txt"
const helloContent = readFile("Hello World.txt");
console.log("Content of Hello World.txt: " + helloContent);

// Write to "Bye World.txt"
writeFile("Bye World.txt", "Writing to the file");

// Check that the writing worked
const byeContent = readFile("Bye World.txt");
console.log("New content of Bye World.txt: " + byeContent);