export {};

function getDetails(name: string, age: number): [string, number, string] {
    const message: string = "Hello, " + name + "! You are " + age + " years old.";
    return [name, age, message];
}

const details = getDetails("Alice", 25);
console.log(details);