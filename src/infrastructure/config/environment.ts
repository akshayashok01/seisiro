import { z } from 'zod'

// Environment validation schema
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'staging', 'production']).default('development'),
  APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
  
  // API Configuration
  VITE_API_BASE_URL: z.string().url(),
  VITE_API_TIMEOUT: z.string().transform(Number).pipe(z.number().positive()),
  
  // Authentication
  VITE_AUTH_TOKEN_KEY: z.string().min(1),
  VITE_AUTH_REFRESH_TOKEN_KEY: z.string().min(1),
  
  // Feature Flags
  VITE_ENABLE_ANALYTICS: z.string().transform(val => val === 'true'),
  VITE_ENABLE_ERROR_REPORTING: z.string().transform(val => val === 'true'),
  VITE_ENABLE_DEBUG_MODE: z.string().transform(val => val === 'true'),
  
  // External Services
  VITE_ANALYTICS_ID: z.string().optional(),
  VITE_SENTRY_DSN: z.string().optional(),
  
  // Application Settings
  VITE_APP_NAME: z.string().min(1),
  VITE_APP_VERSION: z.string().min(1),
  VITE_DEFAULT_LANGUAGE: z.string().min(2).max(5),
  
  // Security
  VITE_CSRF_TOKEN_HEADER: z.string().min(1),
  
  // Performance
  VITE_ENABLE_SERVICE_WORKER: z.string().transform(val => val === 'true'),
  VITE_CACHE_DURATION: z.string().transform(Number).pipe(z.number().positive()),
})

// Parse and validate environment variables
const parseEnv = () => {
  try {
    return envSchema.parse((import.meta as any).env)
  } catch (error) {
    console.error('❌ Invalid environment configuration:', error)
    throw new Error('Invalid environment configuration')
  }
}

// Export validated environment configuration
export const env = parseEnv()

// Environment utilities
export const isDevelopment = env.APP_ENV === 'development'
export const isStaging = env.APP_ENV === 'staging'
export const isProduction = env.APP_ENV === 'production'

// Type for environment configuration
export type Environment = z.infer<typeof envSchema>
