import { request } from './request'
import type { RemoteUser } from './api'
import type { Product } from './types'
import { createProduct } from './productApi'
import { updateProductPrice } from './updateApi'
import { deletePost } from './deleteApi'

async function main(): Promise<void> {
    try {
        // Task 01：获取远程用户信息
        const user: RemoteUser = await request<RemoteUser>(
          'https://jsonplaceholder.typicode.com/users/1');
        console.log(user.id);
        console.log(user.username);
        console.log(user.email);

        const product: Product = {
        id: 3,
        name: "Tablet",
        price: 299.99,
        stock: 15
    };
    const createdProduct = await createProduct(product);
    console.log(createdProduct);
    await updateProductPrice(1, 899)
    await deletePost(1)
    } catch (error) {
      if(error instanceof Error){  
        console.log("程序执行失败：", error.message); 
    }
      else{
        console.log("未知错误：", error);
      }
  }
}

main();