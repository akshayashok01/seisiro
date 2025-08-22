import { UserRepository } from '@/domain/repositories/UserRepository'
import { UserId } from '@/domain/value-objects/UserId'
import { UserNotFoundException } from '@/domain/exceptions/DomainException'
import { UserResponseDTO } from '../dto/UserDTO'
import { UserMapper } from '../mappers/UserMapper'

/**
 * Get User Use Case
 * 
 * Handles the business workflow for retrieving a user by ID.
 */
export class GetUserUseCase {
  constructor(private readonly _userRepository: UserRepository) {}
  
  /**
   * Execute the get user use case
   */
  async execute(userId: string): Promise<UserResponseDTO> {
    // Validate input
    this.validateInput(userId)
    
    // Find user
    const id = UserId.create(userId)
    const user = await this._userRepository.findById(id)
    
    if (!user) {
      throw new UserNotFoundException(userId, 'id')
    }
    
    // Return response
    return UserMapper.toResponseDTO(user)
  }
  
  /**
   * Validate input data
   */
  private validateInput(userId: string): void {
    if (!userId || userId.trim().length === 0) {
      throw new Error('User ID is required')
    }
  }
}
