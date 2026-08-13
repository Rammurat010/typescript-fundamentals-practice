////Order total calculation

interface Order_total_calculation {
  id: number;
  productName: string;
  price: number;
  quantity: number;
}

const order_total_calculation: Order_total_calculation[] = [
  {
    id: 1,
    productName: "laptop",
    price: 3000,
    quantity: 3,
  },
  {
    id: 1,
    productName: "mouse",
    price: 3000,
    quantity: 3,
  },
  {
    id: 1,
    productName: "Keyboard",
    price: 800,
    quantity: 3,
  },
];

let total = 0;
for (let totalData of order_total_calculation) {
  total = total + totalData.price * totalData.quantity;
}
console.log("Order total calculation :", total);
