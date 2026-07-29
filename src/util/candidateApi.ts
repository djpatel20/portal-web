import axios, { InternalAxiosRequestConfig } from 'axios'

const axiosInterceptor = axios.create({
  timeout: 50000,
  // baseURL: process.env.NEXT_PUBLIC_SIT_BACKEND,
  baseURL: 'http://localhost:3030',
  headers: {
    Accept: 'application/json',
    'Access-Control-Allow-Origin': '*',
  },
})

axiosInterceptor.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    let token: string = ''

    if (typeof window !== 'undefined') {
      token = localStorage.getItem('candToken') ?? ''
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  }
)

export default axiosInterceptor
