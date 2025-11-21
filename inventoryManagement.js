let products = ["Laptop", "Phone", "Headphones", "Monitor"];

function logFirstProduct() {
    console.log(products[0]);  // Only log the product name, no additional text
    return products[0];
}

function addProduct(productName) {
    products.push(productName);
    return products;
}

function updateProductName(position, newName) {
    if (position >= 0 && position < products.length) {
        products[position] = newName;
    }
    return products;
}

function removeLastProduct() {
    products.pop();
    return products;
}

module.exports = {
    products,
    logFirstProduct,
    addProduct,
    updateProductName,
    removeLastProduct
};
