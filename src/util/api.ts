import axios, { InternalAxiosRequestConfig } from 'axios'
import  {  AxiosResponse } from "axios";
import { signOut } from 'next-auth/react';

const axiosInterceptor = axios.create({
  timeout: 50000000,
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
      token = localStorage.getItem('token') ?? ''
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  }
)

// axiosInterceptor.interceptors.response.use(
//   (response: AxiosResponse) => response,
//   async (error) => {
//     if (typeof window !== 'undefined' && error.response?.status === 401) {
//       await signOut({ redirect: false }).then(() => {
//         if (typeof window !== 'undefined') {
//           window.location.href = '/'
//         }
//       })
//     }
//     return Promise.reject(error)
//   }
// )

export default axiosInterceptor
