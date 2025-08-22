# Shared Layer

The Shared layer contains utilities, constants, and types that are used across multiple layers of the application.

## Structure

```
shared/
├── types/           # Common TypeScript types and interfaces
├── constants/       # Application-wide constants
├── utils/           # Pure utility functions
├── validators/      # Validation schemas and functions
└── errors/          # Common error types and handling
```

## Principles

1. **Cross-Layer**: Used by multiple layers
2. **Pure Functions**: Utilities should be pure and testable
3. **Type Safety**: Strong TypeScript typing
4. **No Dependencies**: Minimal external dependencies
5. **Immutability**: Prefer immutable operations

## Examples

- Common TypeScript interfaces
- Validation schemas using Zod
- Date formatting utilities
- Error handling utilities
- Application constants
