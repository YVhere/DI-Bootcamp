export {};

// 1-2. Define the structure of a Person object
type Person = {
    name: string;
    age: number;
};

// 3-5. Function that returns an object matching the Person structure
function createPerson(name: string, age: number): Person {
    return { name: name, age: age };
}

// 6-7. Test the function
const person1 = createPerson("Yakov", 30);
console.log(person1);