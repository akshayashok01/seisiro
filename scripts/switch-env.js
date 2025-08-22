#!/usr/bin/env node

/**
 * Environment Switching Script
 * 
 * Usage:
 *   npm run env:dev     - Switch to development environment
 *   npm run env:staging - Switch to staging environment
 *   npm run env:prod    - Switch to production environment
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

const environments = {
  development: '.env.development',
  staging: '.env.staging',
  production: '.env.production'
}

function switchEnvironment(targetEnv) {
  if (!environments[targetEnv]) {
    console.error(`❌ Invalid environment: ${targetEnv}`)
    console.log('Available environments:', Object.keys(environments).join(', '))
    process.exit(1)
  }

  const sourceFile = path.join(rootDir, environments[targetEnv])
  const targetFile = path.join(rootDir, '.env.local')

  try {
    // Check if source environment file exists
    if (!fs.existsSync(sourceFile)) {
      console.error(`❌ Environment file not found: ${sourceFile}`)
      process.exit(1)
    }

    // Copy environment file to .env.local
    fs.copyFileSync(sourceFile, targetFile)
    
    console.log(`✅ Switched to ${targetEnv} environment`)
    console.log(`📁 Copied ${environments[targetEnv]} → .env.local`)
    
    // Display current configuration
    console.log('\n📋 Current environment variables:')
    const envContent = fs.readFileSync(targetFile, 'utf8')
    const envLines = envContent.split('\n').filter(line => 
      line.trim() && !line.startsWith('#')
    )
    
    envLines.forEach(line => {
      const [key, value] = line.split('=')
      if (key && value) {
        console.log(`   ${key}=${value}`)
      }
    })
    
  } catch (error) {
    console.error(`❌ Failed to switch environment: ${error.message}`)
    process.exit(1)
  }
}

// Get target environment from command line arguments
const targetEnv = process.argv[2]

if (!targetEnv) {
  console.log('🔧 Environment Switcher')
  console.log('\nUsage: node switch-env.js <environment>')
  console.log('\nAvailable environments:')
  Object.keys(environments).forEach(env => {
    console.log(`  - ${env}`)
  })
  process.exit(1)
}

switchEnvironment(targetEnv)
