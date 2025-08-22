import { Email } from '../value-objects/Email'
import { UserId } from '../value-objects/UserId'

/**
 * User Entity
 * 
 * Represents a user in the system with business logic and validation.
 * Entities have identity and can change over time.
 */
export class User {
  private constructor(
    private readonly _id: UserId,
    private _email: Email,
    private _name: string,
    private _isActive: boolean = true,
    private readonly _createdAt: Date = new Date(),
    private _updatedAt: Date = new Date(),
  ) {
    this.validateName(_name)
  }
  
  /**
   * Create a new User instance
   */
  static create(
    id: UserId,
    email: Email,
    name: string,
    isActive: boolean = true,
  ): User {
    return new User(id, email, name, isActive)
  }
  
  /**
   * Reconstruct User from persistence
   */
  static fromPersistence(data: {
    id: string
    email: string
    name: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
  }): User {
    return new User(
      UserId.create(data.id),
      Email.create(data.email),
      data.name,
      data.isActive,
      data.createdAt,
      data.updatedAt,
    )
  }
  
  // Getters
  get id(): UserId {
    return this._id
  }
  
  get email(): Email {
    return this._email
  }
  
  get name(): string {
    return this._name
  }
  
  get isActive(): boolean {
    return this._isActive
  }
  
  get createdAt(): Date {
    return this._createdAt
  }
  
  get updatedAt(): Date {
    return this._updatedAt
  }
  
  /**
   * Update user email
   */
  updateEmail(newEmail: Email): void {
    if (this._email.equals(newEmail)) {
      return
    }
    
    this._email = newEmail
    this.touch()
  }
  
  /**
   * Update user name
   */
  updateName(newName: string): void {
    if (this._name === newName) {
      return
    }
    
    this.validateName(newName)
    this._name = newName
    this.touch()
  }
  
  /**
   * Activate user
   */
  activate(): void {
    if (this._isActive) {
      return
    }
    
    this._isActive = true
    this.touch()
  }
  
  /**
   * Deactivate user
   */
  deactivate(): void {
    if (!this._isActive) {
      return
    }
    
    this._isActive = false
    this.touch()
  }
  
  /**
   * Check if user equals another user
   */
  equals(other: User): boolean {
    return this._id.equals(other._id)
  }
  
  /**
   * Convert to persistence format
   */
  toPersistence(): {
    id: string
    email: string
    name: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
  } {
    return {
      id: this._id.value,
      email: this._email.value,
      name: this._name,
      isActive: this._isActive,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
    }
  }
  
  /**
   * Update the updatedAt timestamp
   */
  private touch(): void {
    this._updatedAt = new Date()
  }
  
  /**
   * Validate user name
   */
  private validateName(name: string): void {
    if (!name || name.trim().length === 0) {
      throw new Error('User name cannot be empty')
    }
    
    if (name.trim().length > 100) {
      throw new Error('User name is too long')
    }
  }
}
