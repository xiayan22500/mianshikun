import axios, { AxiosRequestConfig } from "axios";

// 创建 Axios 实例
const axiosInstance = axios.create({
  baseURL: "http://localhost:8101",
  timeout: 10000,
  withCredentials: true,
});
// 请求拦截器
axiosInstance.interceptors.request.use(
  function (config) {
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

// 响应拦截器
axiosInstance.interceptors.response.use(
  function (response) {
    const { data } = response;
    // 未登录处理
    if (data.code === 40100) {
      if (
        !response.request.responseURL.includes("user/get/login") &&
        !window.location.pathname.includes("/user/login")
      ) {
        window.location.href = `/user/login?redirect=${window.location.href}`;
      }
    } else if (data.code !== 0) {
      throw new Error(data.message ?? "服务器错误");
    }
    return data;
  },
  function (error) {
    return Promise.reject(error);
  },
);

/**
 * 封装请求方法，返回正确的类型
 * @param url 请求地址
 * @param options 请求配置
 */
function request<T>(url: string, options?: AxiosRequestConfig): Promise<T> {
  return axiosInstance({
    url,
    ...options,
  }) as Promise<T>;
}

export default request;
