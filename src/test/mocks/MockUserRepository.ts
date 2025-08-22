import { UserRepository } from '@/domain/repositories/UserRepository'
import { User } from '@/domain/entities/User'
import { UserId } from '@/domain/value-objects/UserId'
import { Email } from '@/domain/value-objects/Email'

/**
 * Mock User Repository for Testing
 * 
 * In-memory implementation of UserRepository for testing purposes.
 */
export class MockUserRepository implements UserRepository {
  private users: Map<string, User> = new Map()
  
  async findById(id: UserId): Promise<User | null> {
    return this.users.get(id.value) || null
  }
  
  async findByEmail(email: Email): Promise<User | null> {
    for (const user of this.users.values()) {
      if (user.email.equals(email)) {
        return user
      }
    }
    return null
  }
  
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
    const { page = 1, limit = 10, isActive } = options || {}
    
    let allUsers = Array.from(this.users.values())
    
    // Filter by active status if specified
    if (isActive !== undefined) {
      allUsers = allUsers.filter(user => user.isActive === isActive)
    }
    
    const total = allUsers.length
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const users = allUsers.slice(startIndex, endIndex)
    
    return {
      users,
      total,
      page,
      limit,
    }
  }
  
  async save(user: User): Promise<User> {
    this.users.set(user.id.value, user)
    return user
  }
  
  async delete(id: UserId): Promise<void> {
    this.users.delete(id.value)
  }
  
  async existsByEmail(email: Email): Promise<boolean> {
    const user = await this.findByEmail(email)
    return user !== null
  }
  
  async count(options?: { isActive?: boolean }): Promise<number> {
    if (options?.isActive === undefined) {
      return this.users.size
    }
    
    let count = 0
    for (const user of this.users.values()) {
      if (user.isActive === options.isActive) {
        count++
      }
    }
    return count
  }
  
  // Test helper methods
  clear(): void {
    this.users.clear()
  }
  
  addUser(user: User): void {
    this.users.set(user.id.value, user)
  }
  
  getUsers(): User[] {
    return Array.from(this.users.values())
  }
}
