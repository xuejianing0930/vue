import axios from 'axios'
import { ElMessage } from 'element-plus'

// 创建 axios 实例
const service = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    console.log(config,'config');
    
    // 你可以加入 token，例如：
    // const token = getToken()
    // if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data

    // 自定义错误码判断
    if (res.code !== 200) {
      ElMessage({
        message: res.msg || '服务异常',
        type: 'error',
        duration: 3000
      })
      return Promise.reject(new Error(res.msg || 'Error'))
    } else {
      return res // 注意这里返回的是 res，不是 response
    }
  },
  error => {
    // 统一处理网络错误或服务器错误
    const msg = error?.response?.data?.msg || error.message || '请求失败'
    ElMessage({
      message: msg,
      type: 'error',
      duration: 3000
    })
    return Promise.reject(error)
  }
)

export default service
