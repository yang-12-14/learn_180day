import {User,Product} from './types'
let users:User[]=[
  {
    id: 1,
    username: "John Doe",
    email: "john.doe@example.com",
    isVip: true
  },
  {
    id: 2,
    username: "Jane Smith",
    email: "jane.smith@example.com",
    isVip: false
  }
]
let products:Product[]=[{
  id: 1,
  name: "Laptop",
  price: 999.99,
  stock: 10
},{
  id: 2,
  name: "Phone",
  price: 499.99,
  stock: 20
}
]
export {users,products }