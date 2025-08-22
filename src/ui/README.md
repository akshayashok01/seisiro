# UI Layer

The UI layer contains all React components, pages, and presentation logic. It's responsible for rendering the user interface and handling user interactions.

## Structure

```
ui/
├── components/       # Reusable UI components
├── pages/           # Page components (route handlers)
├── layouts/         # Layout components for different page types
├── hooks/           # Custom React hooks
├── contexts/        # React contexts for state management
├── styles/          # CSS modules, styled components, or CSS files
└── utils/           # UI-specific utility functions
```

## Principles

1. **Presentation Only**: Only concerned with rendering and user interaction
2. **React 19 Features**: Leverages new React 19 capabilities
3. **Reusability**: Components are designed for reuse
4. **Separation**: Business logic is delegated to application layer
5. **Accessibility**: Components follow accessibility best practices

## React 19 Features Used

- **Actions**: For form handling and async operations
- **useActionState**: For managing form state and submissions
- **useOptimistic**: For optimistic UI updates
- **useFormStatus**: For form submission status
- **use**: For reading promises and context conditionally
- **ref as prop**: Simplified ref forwarding
