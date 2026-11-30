export async function deletePost(id: number): Promise<void> {
    // 自己完成
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`,
      {
        method: "DELETE",
      }
    );
    if(!response.ok){
      throw new Error("网络响应失败");
    }
    console.log("删除成功");
}