// Import the array from the data.js module
import persons from "./data.js";

// Function that calculates and prints the average age
function printAverageAge(people) {
    const totalAge = people.reduce((total, person) => total + person.age, 0);
    const averageAge = totalAge / people.length;
    console.log("The average age is: " + averageAge);
}

// Use the imported array with the function
printAverageAge(persons);