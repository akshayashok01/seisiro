import { User } from '@/domain/entities/User'
import { Email } from '@/domain/value-objects/Email'
import { UserId } from '@/domain/value-objects/UserId'
import { UserResponseDTO } from '@/application/dto/UserDTO'

/**
 * User Factory for Tests
 * 
 * Provides factory methods to create test data for users.
 */
export class UserFactory {
  /**
   * Create a User entity for testing
   */
  static createUser(overrides: Partial<{
    id: string
    email: string
    name: string
    isActive: boolean
  }> = {}): User {
    const defaults = {
      id: 'test-user-id',
      email: 'test@example.com',
      name: 'Test User',
      isActive: true,
    }
    
    const data = { ...defaults, ...overrides }
    
    return User.create(
      UserId.create(data.id),
      Email.create(data.email),
      data.name,
      data.isActive,
    )
  }
  
  /**
   * Create a UserResponseDTO for testing
   */
  static createUserResponseDTO(overrides: Partial<UserResponseDTO> = {}): UserResponseDTO {
    const defaults: UserResponseDTO = {
      id: 'test-user-id',
      email: 'test@example.com',
      name: 'Test User',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    
    return { ...defaults, ...overrides }
  }
  
  /**
   * Create multiple User entities for testing
   */
  static createUsers(count: number): User[] {
    return Array.from({ length: count }, (_, index) => 
      this.createUser({
        id: `test-user-${index}`,
        email: `test${index}@example.com`,
        name: `Test User ${index}`,
      }),
    )
  }
  
  /**
   * Create multiple UserResponseDTOs for testing
   */
  static createUserResponseDTOs(count: number): UserResponseDTO[] {
    return Array.from({ length: count }, (_, index) => 
      this.createUserResponseDTO({
        id: `test-user-${index}`,
        email: `test${index}@example.com`,
        name: `Test User ${index}`,
      }),
    )
  }
}
