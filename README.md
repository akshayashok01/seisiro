# React 19 Clean Architecture Application

A modern React 19 application following Clean Architecture principles with comprehensive CI/CD pipeline setup.

## 🏗️ Architecture Overview

This project implements Clean Architecture with clear separation of concerns across four main layers:

```
src/
├── domain/          # Business entities and rules (innermost layer)
├── application/     # Use cases and application services
├── infrastructure/  # External integrations and implementations
├── ui/             # React components and presentation logic
└── shared/         # Cross-cutting concerns and utilities
```

### Clean Architecture Principles

1. **Dependency Inversion**: Inner layers don't depend on outer layers
2. **Single Responsibility**: Each layer has a specific purpose
3. **Separation of Concerns**: Business logic is isolated from UI and infrastructure
4. **Testability**: Each layer can be tested independently

## 🚀 React 19 Features

This application leverages the latest React 19 features:

- **Actions**: Automatic form handling with pending states
- **useActionState**: Simplified form state management
- **useOptimistic**: Optimistic UI updates
- **useFormStatus**: Form submission status tracking
- **use**: Reading promises and context conditionally
- **ref as prop**: No more forwardRef needed
- **Document Metadata**: Native support for title and meta tags

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Vite
- **State Management**: React Query (TanStack Query)
- **Styling**: CSS Modules with modern CSS
- **Testing**: Vitest, Testing Library
- **Linting**: ESLint, Prettier
- **Build**: Vite with environment-specific builds
- **CI/CD**: Jenkins + GitLab CI/CD
- **Containerization**: Docker with multi-stage builds

## 📁 Project Structure

```
├── src/
│   ├── domain/
│   │   ├── entities/        # Business entities (User, etc.)
│   │   ├── value-objects/   # Immutable value objects (Email, UserId)
│   │   ├── repositories/    # Repository interfaces
│   │   ├── services/        # Domain services
│   │   └── exceptions/      # Domain-specific exceptions
│   ├── application/
│   │   ├── use-cases/       # Business workflows
│   │   ├── services/        # Application services
│   │   ├── dto/            # Data Transfer Objects
│   │   └── mappers/        # Entity-DTO mappers
│   ├── infrastructure/
│   │   ├── api/            # HTTP clients
│   │   ├── repositories/   # Repository implementations
│   │   └── config/         # Configuration management
│   ├── ui/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── layouts/        # Layout components
│   │   ├── hooks/          # Custom React hooks
│   │   └── styles/         # CSS styles
│   └── shared/
│       ├── types/          # Common TypeScript types
│       ├── constants/      # Application constants
│       └── utils/          # Utility functions
├── scripts/                # Build and deployment scripts
├── .gitlab-ci.yml         # GitLab CI/CD pipeline
├── Jenkinsfile            # Jenkins pipeline
├── Dockerfile             # Container configuration
└── nginx.conf             # Production web server config
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react-clean-architecture-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment**
   ```bash
   # Copy example environment file
   cp .env.example .env.local
   
   # Or use the environment switcher
   npm run env:dev
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`.

### GitLab CI/CD Setup

If you're using GitLab, run the setup script to configure CI/CD variables:

```bash
npm run setup:gitlab
```

This will help you configure:
- SonarCloud integration
- Slack notifications
- Container registry settings

See the [GitLab CI/CD Guide](./docs/GITLAB_CICD.md) for detailed instructions.

## 🔧 Environment Management

This project supports multiple environments with safe switching:

### Available Environments

- **Development**: Local development with debug features
- **Staging**: Pre-production testing environment  
- **Production**: Live production environment

### Environment Switching

```bash
# Switch to development
npm run env:dev

# Switch to staging
npm run env:staging

# Switch to production
npm run env:prod
```

### Environment Variables

Key environment variables (see `.env.example` for full list):

```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_API_TIMEOUT=10000

# Feature Flags
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_DEBUG_MODE=true

# Application Settings
VITE_APP_NAME=React Clean Architecture App
VITE_APP_VERSION=1.0.0
```

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in UI mode
npm run test:ui
```

### Test Structure

- **Unit Tests**: Test individual components and functions
- **Integration Tests**: Test layer interactions
- **Domain Tests**: Test business logic and entities

Example test locations:
- `src/domain/entities/__tests__/`
- `src/application/use-cases/__tests__/`
- `src/ui/components/__tests__/`

## 🏗️ Building

### Development Build
```bash
npm run build:dev
```

### Staging Build
```bash
npm run build:staging
```

### Production Build
```bash
npm run build:prod
```

## 🚀 CI/CD Pipeline

This project includes two CI/CD solutions:

### Jenkins Pipeline

The `Jenkinsfile` provides:
- Multi-environment builds
- Parallel testing and quality checks
- Security scanning
- Docker image building
- Automated deployment
- Slack notifications

**Key Features:**
- Environment-specific builds
- Dependency caching
- Code quality gates
- Security audits
- Manual production approval

### GitLab CI/CD

The `.gitlab-ci.yml` provides:
- Multi-stage pipeline with parallel jobs
- Environment-specific builds and deployments
- Comprehensive testing and quality checks
- Security scanning and vulnerability assessment
- Docker image building and registry integration

**Key Features:**
- GitLab Container Registry integration
- SonarCloud analysis
- Code coverage reporting
- Environment-specific deployments
- Manual production approval gates
- Slack notifications

## 🐳 Docker Deployment

### Building Docker Image

```bash
# Build for staging
docker build --build-arg ENVIRONMENT=staging -t myapp:staging .

# Build for production  
docker build --build-arg ENVIRONMENT=production -t myapp:production .
```

### Running Container

```bash
# Run staging container
docker run -p 80:80 myapp:staging

# Run production container
docker run -p 80:80 myapp:production
```

The container includes:
- Multi-stage build for optimization
- Nginx web server with optimized configuration
- Security hardening
- Health checks
- Non-root user execution

## 📊 Code Quality

### Linting and Formatting

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Check formatting
npm run format:check

# Format code
npm run format
```

### Type Checking

```bash
# Type check
npm run type-check
```

## 🔒 Security

### Security Features

- Environment variable validation
- CSRF protection
- Security headers in Nginx
- Dependency vulnerability scanning
- Container security hardening
- Non-root container execution

### Security Scanning

```bash
# Audit dependencies
npm audit

# Fix vulnerabilities
npm audit fix
```

## 📈 Performance

### Optimization Features

- Code splitting with Vite
- Tree shaking
- Asset optimization
- Gzip compression
- Browser caching strategies
- Service worker support (configurable)

### Bundle Analysis

```bash
# Analyze bundle
npm run build && npx vite-bundle-analyzer dist
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

### Development Workflow

1. **Setup**: `npm install && npm run env:dev`
2. **Develop**: Make changes with hot reload
3. **Test**: `npm test` 
4. **Lint**: `npm run lint:fix`
5. **Build**: `npm run build:dev`
6. **Commit**: Follow conventional commit format

## 📚 Additional Resources

- [Clean Architecture Guide](./docs/CLEAN_ARCHITECTURE.md)
- [GitLab CI/CD Pipeline Guide](./docs/GITLAB_CICD.md)
- [React 19 Features Guide](./docs/REACT_19_FEATURES.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Contributing Guidelines](./docs/CONTRIBUTING.md)
- [API Documentation](./docs/API.md)
- [Testing Strategy](./docs/TESTING.md)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

For questions and support:
- Create an issue in the repository
- Check the documentation in the `docs/` folder
- Review the architecture decision records (ADRs)

---

Built with ❤️ using React 19 and Clean Architecture principles.
