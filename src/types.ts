interface User {
  id: number;
  username: string;
  email: string;
  isVip: boolean;
}
interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}
let user: User = {
  id: 1,
  username: "John Doe",
  email: "john.doe@example.com",
  isVip: true
};
let product: Product = {
  id: 1,
  name: "Laptop",
  price: 999.99,
  stock: 10
};
export {User,Product}
console.log(user)
console.log(product)