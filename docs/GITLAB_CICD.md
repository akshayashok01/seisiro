# GitLab CI/CD Pipeline Guide

This document explains the GitLab CI/CD pipeline configuration for the React Clean Architecture application.

## Pipeline Overview

The GitLab CI/CD pipeline is defined in `.gitlab-ci.yml` and consists of 7 stages:

```
prepare → quality → security → build → test → package → deploy
```

## Pipeline Stages

### 1. Prepare Stage

**Job: `install_dependencies`**
- Installs npm dependencies
- Creates cache for subsequent jobs
- Stores node_modules as artifacts

### 2. Quality Stage

**Jobs:**
- `lint`: ESLint code quality checks
- `format_check`: Prettier formatting validation
- `type_check`: TypeScript type checking

**Features:**
- Parallel execution for faster feedback
- JUnit report generation for lint results
- Runs on merge requests and main branch

### 3. Security Stage

**Jobs:**
- `security_audit`: npm audit for dependency vulnerabilities
- `sonarcloud_scan`: SonarCloud static analysis

**Features:**
- Dependency vulnerability scanning
- Code quality and security analysis
- Integration with SonarCloud for detailed reports

### 4. Build Stage

**Jobs:**
- `build_development`: Build for development environment
- `build_staging`: Build for staging environment
- `build_production`: Build for production environment

**Features:**
- Environment-specific builds
- Build info generation with pipeline metadata
- Artifacts stored for deployment

### 5. Test Stage

**Jobs:**
- `unit_tests`: Jest/Vitest unit tests with coverage
- `integration_tests`: Integration test suite

**Features:**
- Code coverage reporting
- JUnit test result integration
- Coverage visualization in GitLab

### 6. Package Stage

**Jobs:**
- `docker_staging`: Build and push staging Docker image
- `docker_production`: Build and push production Docker image

**Features:**
- Multi-environment Docker builds
- GitLab Container Registry integration
- Image tagging with commit SHA and environment

### 7. Deploy Stage

**Jobs:**
- `deploy_staging`: Deploy to staging environment
- `deploy_production`: Deploy to production environment

**Features:**
- Environment-specific deployments
- Health checks after deployment
- Slack notifications for deployment status

## Configuration

### Required GitLab Variables

Set these variables in GitLab Project Settings > CI/CD > Variables:

#### SonarCloud Integration
```
SONAR_PROJECT_KEY: your-sonar-project-key
SONAR_ORGANIZATION: your-sonar-organization
SONAR_TOKEN: your-sonar-token
```

#### Slack Notifications
```
SLACK_WEBHOOK_URL: your-slack-webhook-url
```

#### Container Registry (automatically provided by GitLab)
```
CI_REGISTRY: registry.gitlab.com
CI_REGISTRY_USER: gitlab-ci-token
CI_REGISTRY_PASSWORD: (auto-generated)
CI_REGISTRY_IMAGE: registry.gitlab.com/your-group/your-project
```

### Pipeline Rules

The pipeline uses GitLab's `rules` syntax for conditional execution:

#### Merge Request Pipeline
- Runs quality checks (lint, format, type check)
- Runs security audit
- Builds development version
- Runs unit tests

#### Main Branch Pipeline
- Full pipeline execution
- Builds staging version
- Deploys to staging environment
- Runs all tests and quality checks

#### Tag Pipeline
- Builds production version (manual)
- Deploys to production (manual)
- Requires manual approval for production deployment

## Environment Management

### Development Environment
- **Trigger**: Merge requests, develop branch
- **Build**: Automatic
- **Deploy**: Not deployed
- **Purpose**: Code validation and testing

### Staging Environment
- **Trigger**: Main branch commits
- **Build**: Automatic
- **Deploy**: Automatic
- **URL**: https://staging.yourapp.com
- **Purpose**: Pre-production testing

### Production Environment
- **Trigger**: Git tags
- **Build**: Manual approval required
- **Deploy**: Manual approval required
- **URL**: https://yourapp.com
- **Purpose**: Live production environment

## Docker Integration

### Container Registry
The pipeline uses GitLab's built-in Container Registry:

```yaml
# Images are pushed to:
registry.gitlab.com/your-group/your-project:latest
registry.gitlab.com/your-group/your-project:staging
registry.gitlab.com/your-group/your-project:production
registry.gitlab.com/your-group/your-project:commit-sha
```

### Multi-stage Builds
The Dockerfile uses multi-stage builds for optimization:
- **Builder stage**: Compiles the application
- **Production stage**: Serves with Nginx

## Caching Strategy

### Node.js Dependencies
```yaml
cache:
  key: 
    files:
      - package-lock.json
  paths:
    - node_modules/
    - .npm/
```

### SonarCloud Cache
```yaml
cache:
  key: "${CI_JOB_NAME}"
  paths:
    - .sonar/cache
```

## Artifacts and Reports

### Test Reports
- **JUnit**: Test results integration
- **Coverage**: Code coverage visualization
- **ESLint**: Linting results

### Build Artifacts
- **dist/**: Built application files
- **coverage/**: Test coverage reports
- **reports/**: Various pipeline reports

## Notifications

### Slack Integration
The pipeline sends notifications to Slack for:
- Successful deployments
- Failed deployments
- Pipeline status updates

### GitLab Integration
- Merge request status updates
- Pipeline status in commits
- Environment deployment tracking

## Security Features

### Dependency Scanning
- npm audit for known vulnerabilities
- Automatic security updates (configurable)

### Static Analysis
- SonarCloud integration for code quality
- Security hotspot detection
- Code smell identification

### Container Security
- Multi-stage builds for minimal attack surface
- Non-root user execution
- Security headers in Nginx configuration

## Performance Optimizations

### Parallel Execution
Jobs run in parallel where possible:
- Quality checks run simultaneously
- Build jobs for different environments
- Test suites run in parallel

### Caching
- Node.js dependencies cached between runs
- SonarCloud cache for faster analysis
- Docker layer caching (if enabled)

### Artifact Management
- Artifacts expire automatically
- Only necessary files stored
- Efficient artifact compression

## Troubleshooting

### Common Issues

#### Cache Problems
```bash
# Clear cache manually
git push -o ci.variable="CACHE_CLEAR=true"
```

#### Docker Build Failures
- Check Dockerfile syntax
- Verify environment variables
- Review build logs for specific errors

#### Test Failures
- Check test reports in GitLab
- Review coverage requirements
- Verify test environment setup

#### Deployment Issues
- Check environment variables
- Verify deployment scripts
- Review health check endpoints

### Debug Mode
Enable debug mode by setting variable:
```
CI_DEBUG_TRACE: "true"
```

## Best Practices

### Branch Strategy
- **main**: Production-ready code
- **develop**: Integration branch
- **feature/***: Feature development
- **hotfix/***: Production fixes

### Commit Messages
Use conventional commits for better pipeline integration:
```
feat: add new user management feature
fix: resolve authentication bug
docs: update deployment guide
```

### Environment Variables
- Use GitLab's variable masking for sensitive data
- Set appropriate variable scopes (project, group, instance)
- Use file variables for large configurations

### Pipeline Efficiency
- Use `needs` keyword to optimize job dependencies
- Implement proper caching strategies
- Minimize artifact sizes
- Use parallel execution where possible

## Monitoring and Observability

### Pipeline Metrics
GitLab provides built-in metrics for:
- Pipeline success/failure rates
- Job duration trends
- Resource usage

### Application Monitoring
Post-deployment monitoring includes:
- Health check endpoints
- Application performance metrics
- Error tracking integration

## Migration from Other CI/CD

### From GitHub Actions
Key differences when migrating:
- Use `rules` instead of `on` conditions
- GitLab Container Registry instead of GHCR
- Different variable syntax
- Built-in security scanning

### From Jenkins
Advantages of GitLab CI/CD:
- Integrated with source control
- Built-in container registry
- Native Kubernetes integration
- Simplified pipeline syntax

## Advanced Features

### Dynamic Environments
Create review apps for merge requests:
```yaml
review:
  stage: deploy
  script: deploy-review-app.sh
  environment:
    name: review/$CI_COMMIT_REF_SLUG
    url: https://$CI_COMMIT_REF_SLUG.review.yourapp.com
    on_stop: stop_review
  only:
    - merge_requests
```

### Multi-project Pipelines
Trigger pipelines in other projects:
```yaml
trigger_downstream:
  stage: deploy
  trigger:
    project: group/downstream-project
    branch: main
```

### Pipeline Schedules
Set up scheduled pipelines for:
- Nightly builds
- Security scans
- Dependency updates
- Performance tests

This GitLab CI/CD setup provides a robust, scalable pipeline that follows DevOps best practices while leveraging GitLab's native features for maximum efficiency.
