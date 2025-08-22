import { UserRepository } from '@/domain/repositories/UserRepository'
import { CreateUserUseCase } from '../use-cases/CreateUserUseCase'
import { GetUserUseCase } from '../use-cases/GetUserUseCase'
import { 
  CreateUserDTO, 
  UpdateUserDTO, 
  UserResponseDTO, 
  UserListResponseDTO,
  UserQueryDTO, 
} from '../dto/UserDTO'
import { UserMapper } from '../mappers/UserMapper'
import { UserId } from '@/domain/value-objects/UserId'
import { UserNotFoundException } from '@/domain/exceptions/DomainException'

/**
 * User Service
 * 
 * Application service that coordinates user-related operations.
 * Acts as a facade for user use cases.
 */
export class UserService {
  private readonly createUserUseCase: CreateUserUseCase
  private readonly getUserUseCase: GetUserUseCase
  
  constructor(private readonly userRepository: UserRepository) {
    this.createUserUseCase = new CreateUserUseCase(userRepository)
    this.getUserUseCase = new GetUserUseCase(userRepository)
  }
  
  /**
   * Create a new user
   */
  async createUser(dto: CreateUserDTO): Promise<UserResponseDTO> {
    return this.createUserUseCase.execute(dto)
  }
  
  /**
   * Get user by ID
   */
  async getUserById(userId: string): Promise<UserResponseDTO> {
    return this.getUserUseCase.execute(userId)
  }
  
  /**
   * Update user
   */
  async updateUser(userId: string, dto: UpdateUserDTO): Promise<UserResponseDTO> {
    const id = UserId.create(userId)
    const user = await this.userRepository.findById(id)
    
    if (!user) {
      throw new UserNotFoundException(userId, 'id')
    }
    
    UserMapper.applyUpdateDTO(user, dto)
    const updatedUser = await this.userRepository.save(user)
    
    return UserMapper.toResponseDTO(updatedUser)
  }
  
  /**
   * Delete user
   */
  async deleteUser(userId: string): Promise<void> {
    const id = UserId.create(userId)
    const user = await this.userRepository.findById(id)
    
    if (!user) {
      throw new UserNotFoundException(userId, 'id')
    }
    
    await this.userRepository.delete(id)
  }
  
  /**
   * Get users with pagination
   */
  async getUsers(query: UserQueryDTO = {}): Promise<UserListResponseDTO> {
    const { page = 1, limit = 10, isActive } = query
    
    const result = await this.userRepository.findAll({
      page,
      limit,
      isActive,
    })
    
    return UserMapper.toListResponseDTO(result.users, {
      total: result.total,
      page: result.page,
      limit: result.limit,
    })
  }
}
