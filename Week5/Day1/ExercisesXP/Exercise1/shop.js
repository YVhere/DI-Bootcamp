// Require the products from the products.js module
const products = require("./products.js");

// Function that searches for a product by its name
function findProduct(productName) {
    const product = products.find((item) => item.name === productName);

    if (product) {
        console.log("Name: " + product.name + ", Price: " + product.price + ", Category: " + product.category);
    } else {
        console.log("Product " + productName + " not found");
    }
}

// Call the function with different product names
findProduct("Laptop");
findProduct("Coffee mug");
findProduct("Notebook");
findProduct("Bicycle");