export {};

class Product {
    readonly id: number;
    public name: string;
    public price: number;

    constructor(id: number, name: string, price: number) {
        this.id = id;
        this.name = name;
        this.price = price;
    }

    getProductInfo(): string {
        return "Product: " + this.name + ", Price: " + this.price + "$";
    }
}

const product1 = new Product(1, "Laptop", 3500);
console.log(product1.getProductInfo());

// Attempt to modify the id property:
// product1.id = 2;
// Result: TypeScript error -> Cannot assign to 'id' because it is a read-only property.

// name and price are not readonly, so they can be changed
product1.price = 3000;
console.log(product1.getProductInfo());