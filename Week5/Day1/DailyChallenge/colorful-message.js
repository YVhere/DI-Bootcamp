// Require the chalk package
const chalk = require("chalk");

// Function that displays a colorful message in the terminal
function showColorfulMessage() {
    console.log(chalk.green.bold("Welcome to the Daily Challenge!"));
    console.log(chalk.blue("Node.js modules are ") + chalk.yellow.underline("awesome") + chalk.blue("!"));
    console.log(chalk.bgMagenta.white(" Keep learning and coding! "));
}

// Export the function
module.exports = showColorfulMessage;