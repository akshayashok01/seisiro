# Application Layer

The Application layer orchestrates the flow of data to and from the domain layer. It contains use cases and application services that coordinate domain objects to fulfill business requirements.

## Structure

```
application/
├── use-cases/         # Application use cases (business workflows)
├── services/          # Application services for coordination
├── interfaces/        # Interfaces for external dependencies
├── dto/              # Data Transfer Objects for external communication
└── mappers/          # Map between domain objects and DTOs
```

## Principles

1. **Orchestration**: Coordinates domain objects and external services
2. **Use Cases**: Each use case represents a business workflow
3. **Dependency Inversion**: Depends on abstractions, not concretions
4. **Transaction Management**: Handles transaction boundaries
5. **Validation**: Input validation and business rule enforcement

## Examples

- CreateUserUseCase for user registration workflow
- AuthenticationService for login/logout coordination
- UserMapper to convert between User entity and UserDTO
- EmailService interface (implemented in infrastructure)
