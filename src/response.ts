interface ApiResponse<T> {
    code: number;
    message: string;
    data: T;
}
function createResponse<T>(data: T): ApiResponse<T> {
    return {
        code: 200,
        message: "success",
        data: data
    };
}
export { ApiResponse, createResponse };