"use strict";
//// ProductModel
const product = {
    id: 1,
    productName: "laptop",
    price: 250000,
    stock: 5,
    isAvailable: true,
};
console.log(product);
console.log(product.productName);
const products = [
    {
        id: 1,
        productName: "laptop",
        price: 250000,
        stock: 5,
        isAvailable: true,
    },
    {
        id: 2,
        productName: "tv",
        price: 2000,
        stock: 7,
        isAvailable: true,
    },
    {
        id: 3,
        productName: "mobile",
        price: 25000,
        stock: 0,
        isAvailable: false,
    },
];
console.log(products);
console.log(products[2].productName);
