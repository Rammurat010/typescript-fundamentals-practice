//// ProductModel

interface Product {
  id: number;
  productName: string;
  price: number;
  stock: number;
  isAvailable: boolean;
}
const product: Product = {
  id: 1,
  productName: "laptop",
  price: 250000,
  stock: 5,
  isAvailable: true,
};
console.log(product);
console.log(product.productName);

/////// multiple

interface Products {
  id: number;
  productName: string;
  price: number;
  stock: number;
  isAvailable: boolean;
}
const products: Products[] = [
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
