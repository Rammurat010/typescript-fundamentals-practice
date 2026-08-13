interface Product_searching {
  id: number;
  productName: string;
  price: number;
  category: string;
  stock: number;
  isAvailable: boolean;
}

let product_searching: Product_searching[] = [
  {
    id: 1,
    productName: "mouse",
    price: 300,
    category: "Electronics",
    stock: 3,
    isAvailable: true,
  },
  {
    id: 2,
    productName: "cover",
    price: 30,
    category: "plaastic",
    stock: 4,
    isAvailable: true,
  },
  {
    id: 3,
    productName: "keyword",
    price: 800,
    category: "Electronics",
    stock: 7,
    isAvailable: true,
  },
  {
    id: 4,
    productName: "laptop",
    price: 30000,
    category: "Electronics",
    stock: 9,
    isAvailable: true,
  },
  {
    id: 5,
    productName: "cpu",
    price: 3000,
    category: "Electronics",
    stock: 0,
    isAvailable: false,
  },
];

// console.log(product_searching);

/// use find
let productsearch = "cpu";
const products = product_searching.find((product) => {
  return product.productName == productsearch;
});
console.log("use filter :", products);

/// use filter and inclides
const productFilter = product_searching.filter((products) => {
  return products.productName.includes(productsearch);
});

console.log("use filter :", productFilter);
