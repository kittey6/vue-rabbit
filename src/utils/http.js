import axios from "axios";
import { ElMessage } from 'element-plus';
import { useUserStore } from '../stores/user'
import 'element-plus/theme-chalk/el-message.css'
import router from '../router'
const httpInstance = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 8000
})

// 添加请求拦截器
httpInstance.interceptors.request.use(function (config) {
  //从pinia中获取token数据
  const userStore = useUserStore()
  const token = userStore.userInfo.token
  //拼接token数据
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  // 在发送请求之前做些什么
  return config;
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error);
});

// 添加响应拦截器
httpInstance.interceptors.response.use(function (response) {
  // 2xx 范围内的状态码都会触发该函数。
  // 对响应数据做点什么
  return response;
}, function (error) {
  //统一错误提示
  ElMessage({
    type: 'warning',
    message: error.response.data.message
  })

  //token 401错误
  const userStore = useUserStore()
  if (error.response.status === 401) {
    // 清除本地token
    userStore.clearUserInfo()
    // 跳转到登录页
    router.push('/login')
  }

  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  return Promise.reject(error);
});

export default httpInstance