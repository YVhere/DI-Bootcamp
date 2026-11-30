export {};

// Overload signatures: the two ways to call greet
function greet(): string;
function greet(name: string): string;

// Implementation with a default parameter
function greet(name: string = "stranger"): string {
    return "Hello, " + name + "!";
}

// Test both ways
console.log(greet("Yakov"));
console.log(greet());