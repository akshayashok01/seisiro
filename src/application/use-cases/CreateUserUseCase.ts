import { UserRepository } from '@/domain/repositories/UserRepository'
import { Email } from '@/domain/value-objects/Email'
import { UserAlreadyExistsException } from '@/domain/exceptions/DomainException'
import { CreateUserDTO, UserResponseDTO } from '../dto/UserDTO'
import { UserMapper } from '../mappers/UserMapper'

/**
 * Create User Use Case
 * 
 * Handles the business workflow for creating a new user.
 * Coordinates domain objects and enforces business rules.
 */
export class CreateUserUseCase {
  constructor(private readonly _userRepository: UserRepository) {}
  
  /**
   * Execute the create user use case
   */
  async execute(dto: CreateUserDTO): Promise<UserResponseDTO> {
    // Validate input
    this.validateInput(dto)
    
    // Check if user already exists
    const email = Email.create(dto.email)
    const existingUser = await this._userRepository.findByEmail(email)
    
    if (existingUser) {
      throw new UserAlreadyExistsException(dto.email)
    }
    
    // Create new user
    const user = UserMapper.fromCreateDTO(dto)
    
    // Save user
    const savedUser = await this._userRepository.save(user)
    
    // Return response
    return UserMapper.toResponseDTO(savedUser)
  }
  
  /**
   * Validate input data
   */
  private validateInput(dto: CreateUserDTO): void {
    if (!dto.email || dto.email.trim().length === 0) {
      throw new Error('Email is required')
    }
    
    if (!dto.name || dto.name.trim().length === 0) {
      throw new Error('Name is required')
    }
    
    if (dto.name.trim().length > 100) {
      throw new Error('Name is too long')
    }
  }
}
