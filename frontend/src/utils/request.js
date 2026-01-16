import axios from "axios";

const request = axios.create({
    baseURL: "http://localhost:8080/api",
    timeout: 5000,
    withCredentials: true //允许携带Cookie(跨域时必须)
})

//响应拦截器(简化返回数据)
request.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        console.log("请求失败:", error)
        return Promise.reject(error)
    }
)

export default request;