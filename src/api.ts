
export interface RemoteUser {
    id: number;
    username: string;
    email: string;
}


async function getRemoteUser(): Promise<void> {
    try {
        // 1. 发送请求
        const response =await fetch("https://jsonplaceholder.typicode.com/users/1");
        // 2. 检查请求是否成功
        if(!response.ok){
          throw new Error("网络响应失败");
        }
        // 3. 解析 JSON 数据
        const data = await response.json() as RemoteUser;

        // 4. 输出数据
        console.log(data.id);
        console.log(data.username);
        console.log(data.email);
    }catch (error) {
        console.log("请求失败：", error);
    }
}

getRemoteUser();