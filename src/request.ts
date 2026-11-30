export async function request<T>(url: string): Promise<T> {
    // 1. 发送请求
    const response = await fetch(url);
    // 2. 检查请求状态
    if (!response.ok) {
        throw new Error("请求失败");
    }
    // 3. 解析 JSON
    const data = await response.json() as T;

    // 4. 返回数据
    return data;
  }