import {users,products} from './data'
import {addUser,getUserById,updateUsername,deleteUser} from './userService'
import {addProduct,getProductById,updateProductPrice,deleteProduct} from './productService'
import {createResponse} from './response'
import {request} from './request'
import type {RemoteUser} from './api'
import {createProduct} from './productApi'

addUser({
  id: 3,
  username: "Bob Johnson",
  email: "bob.johnson@example.com",
  isVip: false
})
console.log("新增后用户数量：", users.length);
console.log("查询用户：", getUserById(2))
console.log("修改是否成功：", updateUsername(1, "John Updated"));
console.log("修改后的用户：", getUserById(1));
console.log("删除是否成功：", deleteUser(2));
console.log("删除后用户数量：", users.length);
console.log("查询不存在的用户：", getUserById(7));


addProduct({
  id: 3,
  name: "Tablet",
  price: 299.99,
  stock: 15
})
console.log("新增后商品数量：", products.length)
console.log("查询商品：", getProductById(2))
console.log("修改价格：", updateProductPrice(1, 1099.99))
console.log("修改后的商品：", getProductById(1))
console.log("删除商品：", deleteProduct(2))
console.log("删除后商品数量：", products.length)
console.log("查询不存在的商品：", getProductById(7))
console.log(createResponse(users[0]));
console.log(createResponse(products));
console.log(createResponse("商品创建成功"));

async function testRequest(): Promise<void> {
    try {
        const data = await request<RemoteUser>(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        console.log(data.id);
        console.log(data.username);
        console.log(data.email);

    } catch (error) {
        console.log("请求失败：", error);
    }
    try {
        const data = await createProduct({
            id: 4,
            name: "Smartphone",
            price: 499.99,
            stock: 20
        });
        console.log(data.id);
        console.log(data.name);
        console.log(data.price);
        console.log(data.stock);
    } catch (error) {
        console.log("创建商品失败：", error);
    }
}

testRequest();