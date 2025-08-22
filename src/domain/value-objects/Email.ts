import { z } from 'zod'

/**
 * Email Value Object
 * 
 * Represents an email address with validation.
 * Value objects are immutable and validate their own state.
 */
export class Email {
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  
  private constructor(private readonly _value: string) {
    this.validate(_value)
  }
  
  /**
   * Create a new Email instance
   */
  static create(value: string): Email {
    return new Email(value.toLowerCase().trim())
  }
  
  /**
   * Get the email value
   */
  get value(): string {
    return this._value
  }
  
  /**
   * Get the domain part of the email
   */
  get domain(): string {
    return this._value.split('@')[1]
  }
  
  /**
   * Get the local part of the email
   */
  get localPart(): string {
    return this._value.split('@')[0]
  }
  
  /**
   * Check if this email equals another email
   */
  equals(other: Email): boolean {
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
   * Validate email format
   */
  private validate(value: string): void {
    const schema = z.string()
      .min(1, 'Email cannot be empty')
      .max(254, 'Email is too long')
      .regex(Email.EMAIL_REGEX, 'Invalid email format')
    
    const result = schema.safeParse(value)
    
    if (!result.success) {
      throw new Error(`Invalid email: ${result.error.errors[0].message}`)
    }
  }
}
