export async function updateProductPrice(
    id: number,
    newPrice: number
): Promise<void> {
    // 自己完成
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
      },
        body: JSON.stringify({
          price: newPrice,
      }
    )
  }
 )
  if(!response.ok){
    throw new Error("网络响应失败");
  }
  const data = await response.json();
  console.log(data);
}
