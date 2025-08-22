/**
 * Base Domain Exception
 * 
 * Base class for all domain-specific exceptions.
 */
export abstract class DomainException extends Error {
  constructor(
    message: string,
    public readonly _code: string,
    public readonly _details?: Record<string, unknown>,
  ) {
    super(message)
    this.name = this.constructor.name
    
    // Maintains proper stack trace for where our error was thrown
    if ((Error as any).captureStackTrace) {
      (Error as any).captureStackTrace(this, this.constructor)
    }
  }
}

/**
 * User Not Found Exception
 */
export class UserNotFoundException extends DomainException {
  constructor(identifier: string, identifierType: 'id' | 'email' = 'id') {
    super(
      `User not found with ${identifierType}: ${identifier}`,
      'USER_NOT_FOUND',
      { identifier, identifierType },
    )
  }
}

/**
 * User Already Exists Exception
 */
export class UserAlreadyExistsException extends DomainException {
  constructor(email: string) {
    super(
      `User already exists with email: ${email}`,
      'USER_ALREADY_EXISTS',
      { email },
    )
  }
}

/**
 * Invalid User Data Exception
 */
export class InvalidUserDataException extends DomainException {
  constructor(field: string, value: unknown, reason: string) {
    super(
      `Invalid user data for field '${field}': ${reason}`,
      'INVALID_USER_DATA',
      { field, value, reason },
    )
  }
}

/**
 * User Operation Not Allowed Exception
 */
export class UserOperationNotAllowedException extends DomainException {
  constructor(operation: string, reason: string) {
    super(
      `User operation '${operation}' not allowed: ${reason}`,
      'USER_OPERATION_NOT_ALLOWED',
      { operation, reason },
    )
  }
}
