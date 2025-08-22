# Clean Architecture Guide

This document explains how Clean Architecture principles are implemented in this React application.

## Overview

Clean Architecture, introduced by Robert C. Martin (Uncle Bob), is a software design philosophy that emphasizes separation of concerns and dependency inversion. The architecture is organized in concentric circles, with business logic at the center and external concerns at the edges.

## Architecture Layers

### 1. Domain Layer (Core)

**Location**: `src/domain/`

The innermost layer containing business entities and rules. This layer:
- Has no dependencies on external frameworks
- Contains the most stable code
- Defines business rules and entities
- Includes domain services for complex business operations

**Components**:
- **Entities**: Core business objects with identity (e.g., User)
- **Value Objects**: Immutable objects representing domain concepts (e.g., Email, UserId)
- **Repository Interfaces**: Contracts for data access
- **Domain Services**: Complex business operations
- **Domain Events**: For decoupled communication
- **Exceptions**: Domain-specific error types

**Example**:
```typescript
// Domain Entity
export class User {
  private constructor(
    private readonly _id: UserId,
    private _email: Email,
    private _name: string
  ) {}
  
  updateEmail(newEmail: Email): void {
    if (this._email.equals(newEmail)) return
    this._email = newEmail
    this.touch()
  }
}
```

### 2. Application Layer

**Location**: `src/application/`

Orchestrates the flow of data to and from the domain layer. This layer:
- Contains use cases (business workflows)
- Coordinates domain objects
- Defines interfaces for external dependencies
- Handles transaction boundaries

**Components**:
- **Use Cases**: Specific business workflows
- **Application Services**: Coordinate multiple use cases
- **DTOs**: Data Transfer Objects for external communication
- **Mappers**: Convert between domain objects and DTOs
- **Interfaces**: Contracts for external services

**Example**:
```typescript
// Use Case
export class CreateUserUseCase {
  constructor(private userRepository: UserRepository) {}
  
  async execute(dto: CreateUserDTO): Promise<UserResponseDTO> {
    const email = Email.create(dto.email)
    const existingUser = await this.userRepository.findByEmail(email)
    
    if (existingUser) {
      throw new UserAlreadyExistsException(dto.email)
    }
    
    const user = UserMapper.fromCreateDTO(dto)
    const savedUser = await this.userRepository.save(user)
    
    return UserMapper.toResponseDTO(savedUser)
  }
}
```

### 3. Infrastructure Layer

**Location**: `src/infrastructure/`

Contains implementations of interfaces defined in inner layers. This layer:
- Implements repository interfaces
- Handles external API communication
- Manages configuration and environment
- Provides adapters for external libraries

**Components**:
- **Repository Implementations**: Concrete data access implementations
- **API Clients**: HTTP communication with external services
- **Configuration**: Environment and settings management
- **Adapters**: Bridge external libraries to our interfaces

**Example**:
```typescript
// Repository Implementation
export class HttpUserRepository implements UserRepository {
  constructor(private apiClient: ApiClient) {}
  
  async findById(id: UserId): Promise<User | null> {
    try {
      const response = await this.apiClient.get<UserApiResponse>(`/users/${id.value}`)
      return this.mapApiResponseToUser(response)
    } catch (error: any) {
      if (error.response?.status === 404) return null
      throw error
    }
  }
}
```

### 4. UI Layer (Presentation)

**Location**: `src/ui/`

Contains React components and presentation logic. This layer:
- Renders user interfaces
- Handles user interactions
- Manages UI state
- Delegates business logic to application layer

**Components**:
- **Components**: Reusable UI components
- **Pages**: Route-level components
- **Layouts**: Page structure components
- **Hooks**: Custom React hooks
- **Contexts**: React context providers

**Example**:
```typescript
// React Component using Actions
export function UserForm({ action, user, mode }: UserFormProps) {
  return (
    <form action={action}>
      <input name="name" defaultValue={user?.name || ''} required />
      <input name="email" defaultValue={user?.email || ''} required />
      <SubmitButton mode={mode} />
    </form>
  )
}
```

## Dependency Flow

```
UI Layer → Application Layer → Domain Layer
    ↓           ↓               ↑
Infrastructure Layer ←----------┘
```

**Key Principles**:
1. **Dependency Inversion**: Outer layers depend on inner layers, never the reverse
2. **Interface Segregation**: Dependencies are injected through interfaces
3. **Single Responsibility**: Each layer has a specific purpose
4. **Open/Closed**: Open for extension, closed for modification

## Benefits

### 1. Testability
Each layer can be tested independently:
- Domain logic tests don't need UI or database
- Application tests can use mock repositories
- UI tests can use mock services

### 2. Maintainability
- Changes in one layer don't affect others
- Business logic is isolated and protected
- Easy to understand and modify

### 3. Flexibility
- Can swap implementations without changing business logic
- Easy to add new features
- Framework-independent core

### 4. Scalability
- Clear boundaries enable team scaling
- Parallel development across layers
- Independent deployment of layers

## Implementation Guidelines

### 1. Domain Layer Rules
- No external dependencies
- Pure business logic only
- Validate entity state
- Use value objects for domain concepts
- Throw domain-specific exceptions

### 2. Application Layer Rules
- Orchestrate domain objects
- Handle transaction boundaries
- Convert between DTOs and entities
- Implement use cases as single methods
- Depend only on domain interfaces

### 3. Infrastructure Layer Rules
- Implement interfaces from inner layers
- Handle external system communication
- Manage configuration and environment
- Provide error handling and logging
- Convert external data to domain objects

### 4. UI Layer Rules
- Focus on presentation and user interaction
- Delegate business logic to application layer
- Use React 19 features effectively
- Keep components simple and focused
- Handle UI state only

## Common Patterns

### 1. Repository Pattern
```typescript
// Domain interface
interface UserRepository {
  findById(id: UserId): Promise<User | null>
  save(user: User): Promise<User>
}

// Infrastructure implementation
class HttpUserRepository implements UserRepository {
  // Implementation details
}
```

### 2. Use Case Pattern
```typescript
class CreateUserUseCase {
  async execute(dto: CreateUserDTO): Promise<UserResponseDTO> {
    // Business workflow implementation
  }
}
```

### 3. Mapper Pattern
```typescript
class UserMapper {
  static toResponseDTO(user: User): UserResponseDTO {
    // Convert domain entity to DTO
  }
  
  static fromCreateDTO(dto: CreateUserDTO): User {
    // Convert DTO to domain entity
  }
}
```

### 4. Value Object Pattern
```typescript
class Email {
  private constructor(private readonly _value: string) {
    this.validate(_value)
  }
  
  static create(value: string): Email {
    return new Email(value.toLowerCase().trim())
  }
}
```

## Testing Strategy

### Domain Layer Testing
- Test business rules and validation
- Test entity behavior
- Test value object immutability
- Use pure unit tests

### Application Layer Testing
- Test use case workflows
- Mock repository dependencies
- Test error handling
- Test transaction boundaries

### Infrastructure Layer Testing
- Test external integrations
- Use integration tests
- Mock external services
- Test error scenarios

### UI Layer Testing
- Test component rendering
- Test user interactions
- Mock application services
- Test React 19 features

## Migration Strategy

When migrating existing code to Clean Architecture:

1. **Start with Domain**: Extract business entities and rules
2. **Add Application Layer**: Create use cases for existing workflows
3. **Implement Infrastructure**: Move external dependencies
4. **Refactor UI**: Simplify components and delegate to application layer
5. **Add Tests**: Test each layer independently

## Best Practices

1. **Keep Domain Pure**: No external dependencies in domain layer
2. **Use Dependency Injection**: Inject dependencies through constructors
3. **Validate at Boundaries**: Validate input at each layer boundary
4. **Handle Errors Appropriately**: Use domain exceptions for business errors
5. **Keep Interfaces Small**: Follow Interface Segregation Principle
6. **Document Decisions**: Use ADRs for architectural decisions
7. **Refactor Continuously**: Improve design as understanding grows

## Common Pitfalls

1. **Anemic Domain Model**: Putting all logic in services instead of entities
2. **Leaky Abstractions**: Exposing implementation details through interfaces
3. **Over-Engineering**: Adding unnecessary complexity for simple features
4. **Ignoring Boundaries**: Mixing concerns across layers
5. **Poor Error Handling**: Not handling errors at appropriate layers

## Conclusion

Clean Architecture provides a solid foundation for building maintainable, testable, and scalable React applications. By following these principles and patterns, you can create applications that are easy to understand, modify, and extend over time.
