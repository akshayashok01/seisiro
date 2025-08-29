import { User } from '@/domain/entities/User'
import { Email } from '@/domain/value-objects/Email'
import { UserId } from '@/domain/value-objects/UserId'
import {
  CreateUserDTO,
  UpdateUserDTO,
  UserResponseDTO,
  UserListResponseDTO,
} from '../dto/UserDTO'
// import { UserResponse } from '../dto/userResponse'

/**
 * User Mapper
 *
 * Maps between domain entities and DTOs.
 * Handles the conversion between different representations.
 */
export class UserMapper {
  /**
   * Map User entity to UserResponseDTO
   */
  static toResponseDTO(user: User): UserResponseDTO {
    return {
      id: user.id.value,
      email: user.email.value,
      name: user.name,
      isActive: user.isActive,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    }
  }

  /**
   * Map array of User entities to UserListResponseDTO
   */
  static toListResponseDTO(
    users: User[],
    pagination: {
      total: number
      page: number
      limit: number
    },
  ): UserListResponseDTO {
    return {
      users: users.map(user => this.toResponseDTO(user)),
      pagination: {
        ...pagination,
        totalPages: Math.ceil(pagination.total / pagination.limit),
      },
    }
  }

  /**
   * Map CreateUserDTO to User entity
   */
  static fromCreateDTO(dto: CreateUserDTO): User {
    return User.create(
      UserId.generate(),
      Email.create(dto.email),
      dto.name,
    )
  }

  /**
   * Apply UpdateUserDTO to existing User entity
   */
  static applyUpdateDTO(user: User, dto: UpdateUserDTO): void {
    if (dto.name !== undefined) {
      user.updateName(dto.name)
    }

    if (dto.email !== undefined) {
      user.updateEmail(Email.create(dto.email))
    }
  }
}
