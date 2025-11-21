// src/productInventory.js

// Task 2: Create the Product Inventory Array
let products = ["Laptop", "Phone", "Headphones", "Monitor"];

// Task 3: Access Product Information
function logFirstProduct() {
    console.log(products[0]);  // Only log the product name, no additional text
    return products[0];
}

// Task 4: Add a Product
function addProduct(productName) {
    products.push(productName);
    return products;
}

// Task 5: Update Product Information
function updateProductName(position, newName) {
    if (position >= 0 && position < products.length) {
        products[position] = newName;
    }
    return products;
}

// Task 6: Remove a Product
function removeLastProduct() {
    products.pop();
    return products;
}

// Export functions for testing
module.exports = {
    products,
    logFirstProduct,
    addProduct,
    updateProductName,
    removeLastProduct
};