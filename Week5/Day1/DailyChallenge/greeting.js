// Function that returns a personalized greeting message
function greet(name) {
    return "Hello, " + name + "! Welcome to Node.js!";
}

// Export the greet function using the Node.js module system (CommonJS)
module.exports = greet;