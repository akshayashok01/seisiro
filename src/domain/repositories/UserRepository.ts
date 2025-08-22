import { User } from '../entities/User'
import { UserId } from '../value-objects/UserId'
import { Email } from '../value-objects/Email'

/**
 * User Repository Interface
 * 
 * Defines the contract for user data access.
 * This interface is implemented in the infrastructure layer.
 */
export interface UserRepository {
  /**
   * Find user by ID
   */
  findById(_id: UserId): Promise<User | null>
  
  /**
   * Find user by email
   */
  findByEmail(_email: Email): Promise<User | null>
  
  /**
   * Find all users with pagination
   */
  findAll(_options?: {
    page?: number
    limit?: number
    isActive?: boolean
  }): Promise<{
    users: User[]
    total: number
    page: number
    limit: number
  }>
  
  /**
   * Save user (create or update)
   */
  save(_user: User): Promise<User>

  /**
   * Delete user by ID
   */
  delete(_id: UserId): Promise<void>

  /**
   * Check if user exists by email
   */
  existsByEmail(_email: Email): Promise<boolean>

  /**
   * Count total users
   */
  count(_options?: { isActive?: boolean }): Promise<number>
}
