import axios from 'axios'

// Base URL của Spring Boot backend. Đổi qua file .env khi deploy:
// VITE_API_BASE_URL=https://api.muli.vn/api
const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

const http = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Gắn JWT access token vào mọi request (trừ khi request tự đánh dấu bỏ qua)
http.interceptors.request.use((config) => {
  const token = localStorage.getItem('muli_access_token')
  if (token && !config.skipAuth) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Xử lý lỗi tập trung: chuẩn hoá message + tự đăng xuất khi 401
let isRefreshing = false

http.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const { response, config } = error

    if (response?.status === 401 && !config?._retry && !isRefreshing) {
      isRefreshing = true
      config._retry = true
      try {
        const refreshToken = localStorage.getItem('muli_refresh_token')
        if (refreshToken) {
          const { data } = await axios.post(`${baseURL}/auth/refresh`, { refreshToken })
          localStorage.setItem('muli_access_token', data.accessToken)
          config.headers.Authorization = `Bearer ${data.accessToken}`
          return http(config)
        }
      } catch (refreshError) {
        localStorage.removeItem('muli_access_token')
        localStorage.removeItem('muli_refresh_token')
        window.location.href = '/login'
      } finally {
        isRefreshing = false
      }
    }

    const message =
      response?.data?.message ||
      response?.data?.error ||
      error.message ||
      'Đã xảy ra lỗi, vui lòng thử lại.'

    return Promise.reject({ status: response?.status, message, raw: error })
  },
)

export default http
