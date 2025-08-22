import { z } from 'zod'

/**
 * UserId Value Object
 * 
 * Represents a unique user identifier.
 * Ensures type safety and prevents primitive obsession.
 */
export class UserId {
  private constructor(private readonly _value: string) {
    this.validate(_value)
  }
  
  /**
   * Create a new UserId instance
   */
  static create(value: string): UserId {
    return new UserId(value.trim())
  }
  
  /**
   * Generate a new random UserId
   */
  static generate(): UserId {
    const id = crypto.randomUUID()
    return new UserId(id)
  }
  
  /**
   * Get the user ID value
   */
  get value(): string {
    return this._value
  }
  
  /**
   * Check if this UserId equals another UserId
   */
  equals(other: UserId): boolean {
    return this._value === other._value
  }
  
  /**
   * Convert to string representation
   */
  toString(): string {
    return this._value
  }
  
  /**
   * Convert to JSON representation
   */
  toJSON(): string {
    return this._value
  }
  
  /**
   * Validate user ID format
   */
  private validate(value: string): void {
    const schema = z.string()
      .min(1, 'User ID cannot be empty')
      .max(100, 'User ID is too long')
    
    const result = schema.safeParse(value)
    
    if (!result.success) {
      throw new Error(`Invalid user ID: ${result.error.errors[0].message}`)
    }
  }
}
