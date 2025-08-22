/**
 * User Data Transfer Objects
 * 
 * DTOs are used to transfer data between layers and external systems.
 * They are simple data structures without business logic.
 */

export interface CreateUserDTO {
  email: string
  name: string
}

export interface UpdateUserDTO {
  name?: string
  email?: string
}

export interface UserResponseDTO {
  id: string
  email: string
  name: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface UserListResponseDTO {
  users: UserResponseDTO[]
  pagination: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface UserQueryDTO {
  page?: number
  limit?: number
  isActive?: boolean
  search?: string
}
