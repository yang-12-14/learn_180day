import type {Product} from './types'



export async function createProduct(product: Product): Promise<Product> {
    // 自己完成
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts', 
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)
      }
    )
    if (!response.ok) {
        throw new Error("请求失败");
    }
    const data = await response.json() as Product;
    return data;
}
