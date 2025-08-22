import { UserRepository } from '@/domain/repositories/UserRepository'
import { User } from '@/domain/entities/User'
import { UserId } from '@/domain/value-objects/UserId'
import { Email } from '@/domain/value-objects/Email'
import { ApiClient } from '../api/ApiClient'
import { z } from 'zod'

/**
 * HTTP User Repository Implementation
 * 
 * Implements the UserRepository interface using HTTP API calls.
 * Handles data transformation between API responses and domain entities.
 */
export class HttpUserRepository implements UserRepository {
  constructor(private readonly _apiClient: ApiClient) {}
  
  /**
   * Find user by ID
   */
  async findById(id: UserId): Promise<User | null> {
    try {
      const response = await this._apiClient.get<UserApiResponse>(`/users/${id.value}`)
      return this.mapApiResponseToUser(response)
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null
      }
      throw error
    }
  }
  
  /**
   * Find user by email
   */
  async findByEmail(email: Email): Promise<User | null> {
    try {
      const response = await this._apiClient.get<UserApiResponse>(`/users/by-email/${email.value}`)
      return this.mapApiResponseToUser(response)
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null
      }
      throw error
    }
  }
  
  /**
   * Find all users with pagination
   */
  async findAll(options?: {
    page?: number
    limit?: number
    isActive?: boolean
  }): Promise<{
    users: User[]
    total: number
    page: number
    limit: number
  }> {
    const params = new URLSearchParams()
    
    if (options?.page) params.append('page', options.page.toString())
    if (options?.limit) params.append('limit', options.limit.toString())
    if (options?.isActive !== undefined) params.append('isActive', options.isActive.toString())
    
    const response = await this._apiClient.get<UserListApiResponse>(`/users?${params}`)
    
    return {
      users: response.data.map(user => this.mapApiResponseToUser(user)),
      total: response.meta.total,
      page: response.meta.page,
      limit: response.meta.limit,
    }
  }
  
  /**
   * Save user (create or update)
   */
  async save(user: User): Promise<User> {
    const userData = user.toPersistence()
    
    try {
      // Try to update first (if user has an ID)
      const response = await this._apiClient.put<UserApiResponse>(`/users/${user.id.value}`, userData)
      return this.mapApiResponseToUser(response)
    } catch (error: any) {
      if (error.response?.status === 404) {
        // User doesn't exist, create new one
        const response = await this._apiClient.post<UserApiResponse>('/users', userData)
        return this.mapApiResponseToUser(response)
      }
      throw error
    }
  }
  
  /**
   * Delete user by ID
   */
  async delete(id: UserId): Promise<void> {
    await this._apiClient.delete(`/users/${id.value}`)
  }
  
  /**
   * Check if user exists by email
   */
  async existsByEmail(email: Email): Promise<boolean> {
    try {
      await this._apiClient.get(`/users/by-email/${email.value}`)
      return true
    } catch (error: any) {
      if (error.response?.status === 404) {
        return false
      }
      throw error
    }
  }
  
  /**
   * Count total users
   */
  async count(options?: { isActive?: boolean }): Promise<number> {
    const params = new URLSearchParams()
    if (options?.isActive !== undefined) params.append('isActive', options.isActive.toString())
    
    const response = await this._apiClient.get<{ count: number }>(`/users/count?${params}`)
    return response.count
  }
  
  /**
   * Map API response to User domain entity
   */
  private mapApiResponseToUser(response: UserApiResponse): User {
    // Validate API response structure
    const validatedResponse = userApiResponseSchema.parse(response)
    
    return User.fromPersistence({
      id: validatedResponse.id,
      email: validatedResponse.email,
      name: validatedResponse.name,
      isActive: validatedResponse.isActive,
      createdAt: new Date(validatedResponse.createdAt),
      updatedAt: new Date(validatedResponse.updatedAt),
    })
  }
}

// API Response Types and Validation
const userApiResponseSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

type UserApiResponse = z.infer<typeof userApiResponseSchema>

interface UserListApiResponse {
  data: UserApiResponse[]
  meta: {
    total: number
    page: number
    limit: number
  }
}
