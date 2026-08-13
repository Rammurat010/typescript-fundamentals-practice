////orderModel

interface Order {
  id: number;
  productName: string;
  quantity: number;
  price: number;
  totalAmount: number;
  status: string;
}
const order: Order = {
  id: 1,
  productName: "laptop",
  quantity: 3,
  price: 30000,
  totalAmount: 90000,
  status: "pending",
};
console.log(order);
console.log(order.status);

///////////// multiple

interface Orders {
  id: number;
  productName: string;
  quantity: number;
  price: number;
  totalAmount: number;
  status: string;
}

const orders: Orders[] = [
  {
    id: 1,
    productName: "laptop",
    quantity: 3,
    price: 30000,
    totalAmount: 90000,
    status: "pending",
  },
  {
    id: 2,
    productName: "mobile",
    quantity: 1,
    price: 20000,
    totalAmount: 20000,
    status: "pending",
  },
  {
    id: 3,
    productName: "tv",
    quantity: 1,
    price: 50000,
    totalAmount: 50000,
    status: "Delivered",
  },
];

console.log(orders);
console.log(orders[1].status);
