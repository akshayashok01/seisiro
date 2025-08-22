import { useState, useCallback } from 'react'
import { UserService } from '@/application/services/UserService'
import { CreateUserDTO, UpdateUserDTO, UserResponseDTO } from '@/application/dto/UserDTO'

/**
 * User Actions Hook
 *
 * Provides user operations with loading states and error handling.
 * React 18 compatible implementation.
 */
export function useUserActions(userService: UserService) {
  // Create User State
  const [createUserState, setCreateUserState] = useState({
    success: false,
    user: null as UserResponseDTO | null,
    error: null as string | null,
    loading: false,
  })

  // Update User State
  const [updateUserState, setUpdateUserState] = useState({
    success: false,
    user: null as UserResponseDTO | null,
    error: null as string | null,
    loading: false,
  })

  // Delete User State
  const [deleteUserState, setDeleteUserState] = useState({
    success: false,
    error: null as string | null,
    loading: false,
  })

  // Create User Action
  const createUser = useCallback(async (formData: FormData) => {
    setCreateUserState(prev => ({ ...prev, loading: true, error: null }))

    try {
      const dto: CreateUserDTO = {
        email: formData.get('email') as string,
        name: formData.get('name') as string,
      }

      const user = await userService.createUser(dto)
      setCreateUserState({ success: true, user, error: null, loading: false })
      return user
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create user'
      setCreateUserState({ success: false, user: null, error: errorMessage, loading: false })
      throw error
    }
  }, [userService])

  // Update User Action
  const updateUser = useCallback(async (userId: string, formData: FormData) => {
    setUpdateUserState(prev => ({ ...prev, loading: true, error: null }))

    try {
      const dto: UpdateUserDTO = {}

      const name = formData.get('name') as string
      const email = formData.get('email') as string

      if (name) dto.name = name
      if (email) dto.email = email

      const user = await userService.updateUser(userId, dto)
      setUpdateUserState({ success: true, user, error: null, loading: false })
      return user
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update user'
      setUpdateUserState({ success: false, user: null, error: errorMessage, loading: false })
      throw error
    }
  }, [userService])

  // Delete User Action
  const deleteUser = useCallback(async (userId: string) => {
    setDeleteUserState(prev => ({ ...prev, loading: true, error: null }))

    try {
      await userService.deleteUser(userId)
      setDeleteUserState({ success: true, error: null, loading: false })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete user'
      setDeleteUserState({ success: false, error: errorMessage, loading: false })
      throw error
    }
  }, [userService])

  return {
    // Create User
    createUser,
    createUserState,
    isCreatingUser: createUserState.loading,

    // Update User
    updateUser,
    updateUserState,
    isUpdatingUser: updateUserState.loading,

    // Delete User
    deleteUser,
    deleteUserState,
    isDeletingUser: deleteUserState.loading,
  }
}

/**
 * Optimistic User Updates Hook
 *
 * Provides optimistic UI updates for better user experience.
 * React 18 compatible implementation.
 */
export function useOptimisticUsers(initialUsers: UserResponseDTO[]) {
  const [users, setUsers] = useState<UserResponseDTO[]>(initialUsers)

  // Update users when initialUsers changes
  useState(() => {
    setUsers(initialUsers)
  })

  const addOptimisticUser = useCallback((newUser: UserResponseDTO) => {
    setUsers(prev => [...prev, newUser])
  }, [])

  const updateOptimisticUser = useCallback((updatedUser: UserResponseDTO) => {
    setUsers(prev => prev.map(user => user.id === updatedUser.id ? updatedUser : user))
  }, [])

  const deleteOptimisticUser = useCallback((deletedUserId: string) => {
    setUsers(prev => prev.filter(user => user.id !== deletedUserId))
  }, [])

  return {
    users,
    addOptimisticUser,
    updateOptimisticUser,
    deleteOptimisticUser,
  }
}
