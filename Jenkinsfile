pipeline {
    agent any
    
    environment {
        NODE_VERSION = '18'
        DOCKER_REGISTRY = 'your-registry.com'
        APP_NAME = 'react-clean-architecture-app'
        SONAR_PROJECT_KEY = 'react-clean-architecture'
    }
    
    parameters {
        choice(
            name: 'ENVIRONMENT',
            choices: ['development', 'staging', 'production'],
            description: 'Target environment for deployment'
        )
        booleanParam(
            name: 'SKIP_TESTS',
            defaultValue: false,
            description: 'Skip running tests'
        )
        booleanParam(
            name: 'DEPLOY',
            defaultValue: true,
            description: 'Deploy after successful build'
        )
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
                script {
                    env.GIT_COMMIT_SHORT = sh(
                        script: 'git rev-parse --short HEAD',
                        returnStdout: true
                    ).trim()
                    env.BUILD_TAG = "${env.BUILD_NUMBER}-${env.GIT_COMMIT_SHORT}"
                }
            }
        }
        
        stage('Setup Node.js') {
            steps {
                script {
                    def nodeHome = tool name: "NodeJS-${NODE_VERSION}", type: 'nodejs'
                    env.PATH = "${nodeHome}/bin:${env.PATH}"
                }
                sh 'node --version'
                sh 'npm --version'
            }
        }
        
        stage('Cache Dependencies') {
            steps {
                script {
                    def cacheKey = "npm-${hashFiles('package-lock.json')}"
                    cache(maxCacheSize: 250, caches: [
                        arbitraryFileCache(
                            path: 'node_modules',
                            fingerprint: cacheKey
                        )
                    ]) {
                        sh 'npm ci --prefer-offline --no-audit'
                    }
                }
            }
        }
        
        stage('Environment Setup') {
            steps {
                script {
                    // Copy environment-specific configuration
                    sh "cp .env.${params.ENVIRONMENT} .env.local"
                    
                    // Validate environment configuration
                    sh 'npm run type-check'
                }
                echo "Environment set to: ${params.ENVIRONMENT}"
            }
        }
        
        stage('Code Quality') {
            parallel {
                stage('Lint') {
                    steps {
                        sh 'npm run lint'
                        publishHTML([
                            allowMissing: false,
                            alwaysLinkToLastBuild: true,
                            keepAll: true,
                            reportDir: 'reports',
                            reportFiles: 'eslint-report.html',
                            reportName: 'ESLint Report'
                        ])
                    }
                }
                
                stage('Format Check') {
                    steps {
                        sh 'npm run format:check'
                    }
                }
                
                stage('Type Check') {
                    steps {
                        sh 'npm run type-check'
                    }
                }
            }
        }
        
        stage('Tests') {
            when {
                not { params.SKIP_TESTS }
            }
            parallel {
                stage('Unit Tests') {
                    steps {
                        sh 'npm run test -- --coverage --reporter=junit --outputFile=reports/junit.xml'
                        
                        publishTestResults(
                            testResultsPattern: 'reports/junit.xml'
                        )
                        
                        publishCoverage(
                            adapters: [
                                istanbulCoberturaAdapter('coverage/cobertura-coverage.xml')
                            ],
                            sourceFileResolver: sourceFiles('STORE_LAST_BUILD')
                        )
                    }
                }
                
                stage('Integration Tests') {
                    steps {
                        sh 'npm run test:integration'
                    }
                }
            }
        }
        
        stage('Security Scan') {
            parallel {
                stage('Dependency Audit') {
                    steps {
                        sh 'npm audit --audit-level=moderate'
                    }
                }
                
                stage('SAST Scan') {
                    steps {
                        script {
                            def scannerHome = tool 'SonarQubeScanner'
                            withSonarQubeEnv('SonarQube') {
                                sh """
                                    ${scannerHome}/bin/sonar-scanner \
                                    -Dsonar.projectKey=${SONAR_PROJECT_KEY} \
                                    -Dsonar.sources=src \
                                    -Dsonar.tests=src \
                                    -Dsonar.test.inclusions=**/*.test.ts,**/*.test.tsx \
                                    -Dsonar.typescript.lcov.reportPaths=coverage/lcov.info \
                                    -Dsonar.testExecutionReportPaths=reports/junit.xml
                                """
                            }
                        }
                    }
                }
            }
        }
        
        stage('Build') {
            steps {
                script {
                    // Build for specific environment
                    sh "npm run build:${params.ENVIRONMENT}"
                    
                    // Archive build artifacts
                    archiveArtifacts(
                        artifacts: 'dist/**/*',
                        allowEmptyArchive: false
                    )
                    
                    // Generate build info
                    writeFile(
                        file: 'dist/build-info.json',
                        text: """
                        {
                            "buildNumber": "${env.BUILD_NUMBER}",
                            "gitCommit": "${env.GIT_COMMIT}",
                            "gitCommitShort": "${env.GIT_COMMIT_SHORT}",
                            "buildTag": "${env.BUILD_TAG}",
                            "environment": "${params.ENVIRONMENT}",
                            "buildTime": "${new Date().toISOString()}",
                            "nodeVersion": "${NODE_VERSION}"
                        }
                        """
                    )
                }
            }
        }
        
        stage('Docker Build') {
            when {
                anyOf {
                    environment name: 'ENVIRONMENT', value: 'staging'
                    environment name: 'ENVIRONMENT', value: 'production'
                }
            }
            steps {
                script {
                    def image = docker.build(
                        "${DOCKER_REGISTRY}/${APP_NAME}:${env.BUILD_TAG}",
                        "--build-arg ENVIRONMENT=${params.ENVIRONMENT} ."
                    )
                    
                    // Tag with environment and latest
                    image.tag("${params.ENVIRONMENT}")
                    if (params.ENVIRONMENT == 'production') {
                        image.tag('latest')
                    }
                    
                    // Push to registry
                    docker.withRegistry("https://${DOCKER_REGISTRY}", 'docker-registry-credentials') {
                        image.push()
                        image.push("${params.ENVIRONMENT}")
                        if (params.ENVIRONMENT == 'production') {
                            image.push('latest')
                        }
                    }
                }
            }
        }
        
        stage('Deploy') {
            when {
                allOf {
                    params.DEPLOY
                    anyOf {
                        environment name: 'ENVIRONMENT', value: 'staging'
                        environment name: 'ENVIRONMENT', value: 'production'
                    }
                }
            }
            steps {
                script {
                    if (params.ENVIRONMENT == 'production') {
                        // Production deployment requires manual approval
                        timeout(time: 5, unit: 'MINUTES') {
                            input message: 'Deploy to production?', ok: 'Deploy',
                                  submitterParameter: 'DEPLOYER'
                        }
                    }
                    
                    // Deploy using your preferred method (Kubernetes, Docker Swarm, etc.)
                    sh """
                        echo "Deploying ${APP_NAME}:${env.BUILD_TAG} to ${params.ENVIRONMENT}"
                        # Add your deployment commands here
                        # kubectl apply -f k8s/${params.ENVIRONMENT}/
                        # docker stack deploy -c docker-compose.${params.ENVIRONMENT}.yml ${APP_NAME}
                    """
                }
            }
        }
    }
    
    post {
        always {
            // Clean up workspace
            cleanWs()
        }
        
        success {
            script {
                if (params.ENVIRONMENT == 'production') {
                    // Notify success for production deployments
                    slackSend(
                        channel: '#deployments',
                        color: 'good',
                        message: """
                        ✅ Production deployment successful!
                        App: ${APP_NAME}
                        Version: ${env.BUILD_TAG}
                        Deployer: ${env.DEPLOYER ?: 'Jenkins'}
                        """
                    )
                }
            }
        }
        
        failure {
            // Notify failure
            slackSend(
                channel: '#ci-cd',
                color: 'danger',
                message: """
                ❌ Build failed!
                Job: ${env.JOB_NAME}
                Build: ${env.BUILD_NUMBER}
                Environment: ${params.ENVIRONMENT}
                """
            )
        }
        
        unstable {
            // Notify unstable build
            slackSend(
                channel: '#ci-cd',
                color: 'warning',
                message: """
                ⚠️ Build unstable!
                Job: ${env.JOB_NAME}
                Build: ${env.BUILD_NUMBER}
                Environment: ${params.ENVIRONMENT}
                """
            )
        }
    }
}
