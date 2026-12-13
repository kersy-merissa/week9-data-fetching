import axios from "axios"

// Layer 1 (HTTP): ONE shared Axios instance. Base URL, timeout and interceptors live here,
// never inside components.
export const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 8000,
})

// Hooks use this to ignore requests that were cancelled on purpose (AbortController),
// without importing axios themselves.
export const isCancel = axios.isCancel

// Request interceptor (Week 6): runs before EVERY request.
// Here it just logs, so you can watch each request in the browser console (level "Verbose").
api.interceptors.request.use((config) => {
  console.debug(`[api] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`, config.params ?? "")
  return config
})

// Response interceptor (Week 6): runs for EVERY response.
// It gives every failure the same shape, so the UI never has to dig through Axios internals:
//   error.status         -> HTTP status (404, 500 ...) or null when there was no response
//   error.isNetworkError -> true when the server could not be reached at all
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error)) return Promise.reject(error) // cancelled on purpose: pass through untouched
    error.status = error.response?.status ?? null
    error.isNetworkError = !error.response && error.code !== "ECONNABORTED"
    return Promise.reject(error)
  }
)
