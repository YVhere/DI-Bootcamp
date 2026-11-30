export {};

// Base class
class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    makeSound(): string {
        return "Some generic animal sound";
    }
}

// Subclass that extends Animal
class Dog extends Animal {
    makeSound(): string {
        return this.name + " says: bark";
    }
}

const myDog = new Dog("Rex");
console.log(myDog.makeSound());

const someAnimal = new Animal("Unknown");
console.log(someAnimal.makeSound());