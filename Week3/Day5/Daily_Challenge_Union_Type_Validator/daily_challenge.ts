export {};

function validateUnionType(value: any, allowedTypes: string[]): boolean {
    const valueType = typeof value;

    for (let i = 0; i < allowedTypes.length; i++) {
        if (valueType === allowedTypes[i]) {
            return true;
        }
    }

    return false;
}

// Demonstrate the usage with variables of different types
const age = 30;
const username = "Yakov";
const isStudent = true;
const hobbies = ["coding", "music"];

console.log(validateUnionType(age, ["string", "number"]));
console.log(validateUnionType(username, ["string", "number"]));
console.log(validateUnionType(isStudent, ["string", "number"]));
console.log(validateUnionType(hobbies, ["object"]));
console.log(validateUnionType(hobbies, ["string", "boolean"]));