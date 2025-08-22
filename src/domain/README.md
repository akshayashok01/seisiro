# Domain Layer

The Domain layer is the core of our Clean Architecture implementation. It contains the business logic and rules that are independent of any external concerns.

## Structure

```
domain/
├── entities/          # Business entities with core business logic
├── value-objects/     # Immutable objects that represent domain concepts
├── repositories/      # Interfaces for data access (implemented in infrastructure)
├── services/          # Domain services for complex business operations
├── events/           # Domain events for decoupled communication
└── exceptions/       # Domain-specific exceptions
```

## Principles

1. **Independence**: No dependencies on external frameworks or libraries
2. **Business Logic**: Contains the core business rules and logic
3. **Immutability**: Value objects should be immutable
4. **Validation**: Entities validate their own state
5. **Events**: Use domain events for side effects

## Examples

- User entity with validation rules
- Email value object with format validation
- UserRepository interface (implemented in infrastructure)
- AuthenticationService for complex auth logic
