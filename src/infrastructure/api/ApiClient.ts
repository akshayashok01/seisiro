import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { env } from '../config/environment'

/**
 * API Client
 * 
 * Centralized HTTP client for API communication.
 * Handles authentication, error handling, and request/response transformation.
 */
export class ApiClient {
  private readonly client: AxiosInstance
  
  constructor() {
    this.client = axios.create({
      baseURL: env.VITE_API_BASE_URL,
      timeout: env.VITE_API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    this.setupInterceptors()
  }
  
  /**
   * GET request
   */
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.get<T>(url, config)
    return response.data
  }
  
  /**
   * POST request
   */
  async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.post<T>(url, data, config)
    return response.data
  }
  
  /**
   * PUT request
   */
  async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.put<T>(url, data, config)
    return response.data
  }
  
  /**
   * DELETE request
   */
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.delete<T>(url, config)
    return response.data
  }
  
  /**
   * Set authentication token
   */
  setAuthToken(token: string): void {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`
  }
  
  /**
   * Remove authentication token
   */
  removeAuthToken(): void {
    delete this.client.defaults.headers.common['Authorization']
  }
  
  /**
   * Setup request/response interceptors
   */
  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add CSRF token if available
        const csrfToken = this.getCSRFToken()
        if (csrfToken) {
          config.headers[env.VITE_CSRF_TOKEN_HEADER] = csrfToken
        }
        
        // Log request in development
        if (env.VITE_ENABLE_DEBUG_MODE) {
          console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`)
        }
        
        return config
      },
      (error) => {
        console.error('❌ API Request Error:', error)
        return Promise.reject(error)
      },
    )
    
    // Response interceptor
    this.client.interceptors.response.use(
      (response: AxiosResponse) => {
        // Log response in development
        if (env.VITE_ENABLE_DEBUG_MODE) {
          console.log(`✅ API Response: ${response.status} ${response.config.url}`)
        }
        
        return response
      },
      (error) => {
        // Handle common error scenarios
        if (error.response?.status === 401) {
          // Handle unauthorized - redirect to login
          this.handleUnauthorized()
        }
        
        if (error.response?.status >= 500) {
          // Handle server errors
          console.error('🔥 Server Error:', error.response.data)
        }
        
        console.error('❌ API Response Error:', error)
        return Promise.reject(error)
      },
    )
  }
  
  /**
   * Get CSRF token from meta tag or storage
   */
  private getCSRFToken(): string | null {
    // Try to get from meta tag first
    const metaTag = document.querySelector('meta[name="csrf-token"]')
    if (metaTag) {
      return metaTag.getAttribute('content')
    }
    
    // Fallback to session storage
    return sessionStorage.getItem('csrf-token')
  }
  
  /**
   * Handle unauthorized response
   */
  private handleUnauthorized(): void {
    // Clear auth tokens
    localStorage.removeItem(env.VITE_AUTH_TOKEN_KEY)
    localStorage.removeItem(env.VITE_AUTH_REFRESH_TOKEN_KEY)
    
    // Redirect to login (you might want to use your router here)
    window.location.href = '/login'
  }
}
