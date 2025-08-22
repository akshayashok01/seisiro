import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock environment variables for tests
vi.mock('@/infrastructure/config/environment', () => ({
  env: {
    NODE_ENV: 'test',
    APP_ENV: 'test',
    VITE_API_BASE_URL: 'http://localhost:3000/api/v1',
    VITE_API_TIMEOUT: 10000,
    VITE_AUTH_TOKEN_KEY: 'auth_token_test',
    VITE_AUTH_REFRESH_TOKEN_KEY: 'refresh_token_test',
    VITE_ENABLE_ANALYTICS: false,
    VITE_ENABLE_ERROR_REPORTING: false,
    VITE_ENABLE_DEBUG_MODE: false,
    VITE_ANALYTICS_ID: '',
    VITE_SENTRY_DSN: '',
    VITE_APP_NAME: 'Test App',
    VITE_APP_VERSION: '1.0.0-test',
    VITE_DEFAULT_LANGUAGE: 'en',
    VITE_CSRF_TOKEN_HEADER: 'X-CSRF-Token',
    VITE_ENABLE_SERVICE_WORKER: false,
    VITE_CACHE_DURATION: 60000,
  },
  isDevelopment: false,
  isStaging: false,
  isProduction: false,
}))

// Mock crypto.randomUUID for tests
Object.defineProperty(globalThis, 'crypto', {
  value: {
    randomUUID: () => `test-uuid-${Math.random().toString(36).substr(2, 9)}`,
  },
})

// Mock window.confirm for tests
Object.defineProperty(window, 'confirm', {
  value: vi.fn(() => true),
})

// Mock console methods to reduce noise in tests
globalThis.console = {
  ...console,
  log: vi.fn(),
  debug: vi.fn(),
  info: vi.fn(),
  warn: vi.fn(),
  error: vi.fn(),
}
