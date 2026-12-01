// Require the chalk package
const chalk = require("chalk");

// Print colorful messages
console.log(chalk.blue("Hello from Node.js!"));
console.log(chalk.green.bold("This text is green and bold"));
console.log(chalk.red.underline("This text is red and underlined"));
console.log(chalk.bgYellow.black(" Black text on a yellow background "));
console.log(chalk.magenta("Magenta") + " and " + chalk.cyan("cyan") + " in one line");
console.log(chalk.hex("#FF8800")("Custom orange color with hex"));