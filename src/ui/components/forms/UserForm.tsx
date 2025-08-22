import { FormEvent } from 'react'
import { UserResponseDTO } from '@/application/dto/UserDTO'

/**
 * User Form Component
 *
 * React 18 compatible form with controlled submission.
 */

interface UserFormProps {
  onSubmit: (_formData: FormData) => Promise<void>
  user?: UserResponseDTO
  mode: 'create' | 'edit'
  isLoading?: boolean
}

export function UserForm({ onSubmit, user, mode, isLoading = false }: UserFormProps) {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    await onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          defaultValue={user?.name || ''}
          required
          className="form-input"
          disabled={isLoading}
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          defaultValue={user?.email || ''}
          required
          className="form-input"
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`submit-button ${isLoading ? 'loading' : ''}`}
      >
        {isLoading ? (
          <>
            <span className="spinner" />
            {mode === 'create' ? 'Creating...' : 'Updating...'}
          </>
        ) : (
          mode === 'create' ? 'Create User' : 'Update User'
        )}
      </button>
    </form>
  )
}
