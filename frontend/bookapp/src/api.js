import axios from 'axios'
export default axios.create({
  baseURL: 'http://127.0.0.1:' + (import.meta.env.VITE_API_PORT || '5000'),
  timeout: 10000
})
export const errorText = err => err.response?.data?.error || 'Cannot reach the library. Check the backend server.'
