import { useState, useEffect } from 'react'
import { UserService } from '@/application/services/UserService'
import { UserResponseDTO } from '@/application/dto/UserDTO'
import { UserCard } from '../components/UserCard'
import { UserForm } from '../components/forms/UserForm'
import { useUserActions, useOptimisticUsers } from '../hooks/useUserActions'

/**
 * Users Page Component
 *
 * React 18 compatible implementation with async data loading.
 */

interface UsersPageProps {
  userService: UserService
}

export function UsersPage({ userService }: UsersPageProps) {
  const [initialUsers, setInitialUsers] = useState<UserResponseDTO[]>([])
  const [isLoadingUsers, setIsLoadingUsers] = useState(true)

  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingUser, setEditingUser] = useState<UserResponseDTO | null>(null)

  // Load initial users
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setIsLoadingUsers(true)
        const response = await userService.getUsers()
        setInitialUsers(response.users)
      } catch (error) {
        console.error('Failed to load users:', error)
      } finally {
        setIsLoadingUsers(false)
      }
    }

    loadUsers()
  }, [userService])

  // Use optimistic updates
  const {
    users,
    addOptimisticUser,
    updateOptimisticUser,
    deleteOptimisticUser,
  } = useOptimisticUsers(initialUsers)

  // Use user actions
  const {
    createUser,
    createUserState,
    isCreatingUser,
    updateUser,
    updateUserState,
    isUpdatingUser,
    deleteUser,
    deleteUserState,
  } = useUserActions(userService)

  // Handle successful user creation
  useEffect(() => {
    if (createUserState.success && createUserState.user) {
      addOptimisticUser(createUserState.user)
      setShowCreateForm(false)
    }
  }, [createUserState.success, createUserState.user, addOptimisticUser])

  // Handle successful user update
  useEffect(() => {
    if (updateUserState.success && updateUserState.user) {
      updateOptimisticUser(updateUserState.user)
      setEditingUser(null)
    }
  }, [updateUserState.success, updateUserState.user, updateOptimisticUser])

  const handleCreateUser = async (formData: FormData) => {
    try {
      await createUser(formData)
    } catch (error) {
      // Error is handled in the hook
    }
  }

  const handleUpdateUser = async (formData: FormData) => {
    if (editingUser) {
      try {
        await updateUser(editingUser.id, formData)
      } catch (error) {
        // Error is handled in the hook
      }
    }
  }

  const handleDeleteUser = async (userId: string) => {
    try {
      deleteOptimisticUser(userId)
      await deleteUser(userId)
    } catch (error) {
      // Revert optimistic update on error
      const response = await userService.getUsers()
      setInitialUsers(response.users)
    }
  }

  const handleEditUser = (user: UserResponseDTO) => {
    setEditingUser(user)
    setShowCreateForm(false)
  }

  if (isLoadingUsers) {
    return <div className="loading">Loading users...</div>
  }
  
  return (
    <div className="users-page">
      <header className="page-header">
        <h1>Users Management</h1>
        <button 
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="btn btn-primary"
        >
          {showCreateForm ? 'Cancel' : 'Add User'}
        </button>
      </header>
      
      {/* Error Messages */}
      {createUserState.error && (
        <div className="error-message">
          Create Error: {createUserState.error}
        </div>
      )}
      
      {updateUserState.error && (
        <div className="error-message">
          Update Error: {updateUserState.error}
        </div>
      )}
      
      {deleteUserState.error && (
        <div className="error-message">
          Delete Error: {deleteUserState.error}
        </div>
      )}
      
      {/* Create User Form */}
      {showCreateForm && (
        <div className="form-section">
          <h2>Create New User</h2>
          <UserForm
            onSubmit={handleCreateUser}
            mode="create"
            isLoading={isCreatingUser}
          />
        </div>
      )}

      {/* Edit User Form */}
      {editingUser && (
        <div className="form-section">
          <h2>Edit User</h2>
          <UserForm
            onSubmit={handleUpdateUser}
            user={editingUser}
            mode="edit"
            isLoading={isUpdatingUser}
          />
          <button
            onClick={() => setEditingUser(null)}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      )}
      
      {/* Users List */}
      <div className="users-grid">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onEdit={handleEditUser}
            onDelete={handleDeleteUser}
          />
        ))}
      </div>
      
      {users.length === 0 && (
        <div className="empty-state">
          <p>No users found. Create your first user!</p>
        </div>
      )}
    </div>
  )
}
