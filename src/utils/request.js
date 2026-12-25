import axios from 'axios'

const request = axios.create({
  baseURL: 'http://localhost:8080',    // 空1：后端的地址，只写到端口
  timeout: 5000
})

export default request  // 空2：把上面做好的东西交出去