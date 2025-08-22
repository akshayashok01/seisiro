import React from 'react'
import { UserResponseDTO } from '@/application/dto/UserDTO'

/**
 * User Card Component
 * 
 * Displays user information in a card format.
 * Uses React 19's ref as prop feature.
 */

interface UserCardProps {
  user: UserResponseDTO
  onEdit?: (_user: UserResponseDTO) => void
  onDelete?: (_userId: string) => void
  ref?: React.Ref<HTMLDivElement>
}

export function UserCard({ user, onEdit, onDelete, ref }: UserCardProps) {
  const handleEdit = () => {
    onEdit?.(user)
  }
  
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      onDelete?.(user.id)
    }
  }
  
  return (
    <div ref={ref} className="user-card">
      <div className="user-card-header">
        <h3 className="user-name">{user.name}</h3>
        <span className={`user-status ${user.isActive ? 'active' : 'inactive'}`}>
          {user.isActive ? 'Active' : 'Inactive'}
        </span>
      </div>
      
      <div className="user-card-body">
        <p className="user-email">{user.email}</p>
        <div className="user-dates">
          <small>Created: {new Date(user.createdAt).toLocaleDateString()}</small>
          <small>Updated: {new Date(user.updatedAt).toLocaleDateString()}</small>
        </div>
      </div>
      
      <div className="user-card-actions">
        <button 
          onClick={handleEdit}
          className="btn btn-secondary"
        >
          Edit
        </button>
        <button 
          onClick={handleDelete}
          className="btn btn-danger"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
