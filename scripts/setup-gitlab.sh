#!/bin/bash

# GitLab CI/CD Setup Script
# This script helps configure GitLab CI/CD variables and settings

set -e

echo "🚀 GitLab CI/CD Setup for React Clean Architecture App"
echo "======================================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Check if GitLab CLI is installed
check_gitlab_cli() {
    if ! command -v glab &> /dev/null; then
        print_warning "GitLab CLI (glab) is not installed."
        print_info "Install it from: https://gitlab.com/gitlab-org/cli"
        print_info "Or use the GitLab web interface to set variables manually."
        return 1
    fi
    return 0
}

# Function to set GitLab CI/CD variable
set_gitlab_variable() {
    local key=$1
    local value=$2
    local masked=${3:-false}
    local protected=${4:-false}
    
    if [ "$masked" = true ]; then
        masked_flag="--masked"
    else
        masked_flag=""
    fi
    
    if [ "$protected" = true ]; then
        protected_flag="--protected"
    else
        protected_flag=""
    fi
    
    if glab variable set "$key" "$value" $masked_flag $protected_flag 2>/dev/null; then
        print_status "Set variable: $key"
    else
        print_error "Failed to set variable: $key"
    fi
}

# Function to prompt for variable input
prompt_variable() {
    local var_name=$1
    local description=$2
    local masked=${3:-false}
    local protected=${4:-false}
    local optional=${5:-false}
    
    echo ""
    print_info "$description"
    
    if [ "$optional" = true ]; then
        echo -n "Enter $var_name (optional): "
    else
        echo -n "Enter $var_name: "
    fi
    
    if [ "$masked" = true ]; then
        read -s value
        echo ""
    else
        read value
    fi
    
    if [ -n "$value" ] || [ "$optional" = false ]; then
        if [ -n "$value" ]; then
            set_gitlab_variable "$var_name" "$value" "$masked" "$protected"
        elif [ "$optional" = false ]; then
            print_error "$var_name is required!"
            exit 1
        fi
    fi
}

# Main setup function
main() {
    echo ""
    print_info "This script will help you configure GitLab CI/CD variables."
    print_info "You can also set these manually in GitLab: Project Settings > CI/CD > Variables"
    echo ""
    
    # Check if GitLab CLI is available
    if ! check_gitlab_cli; then
        echo ""
        print_info "Manual setup instructions:"
        print_info "1. Go to your GitLab project"
        print_info "2. Navigate to Settings > CI/CD > Variables"
        print_info "3. Add the following variables:"
        echo ""
        echo "Required variables:"
        echo "- SONAR_PROJECT_KEY (your SonarCloud project key)"
        echo "- SONAR_ORGANIZATION (your SonarCloud organization)"
        echo "- SONAR_TOKEN (your SonarCloud token) [MASKED]"
        echo ""
        echo "Optional variables:"
        echo "- SLACK_WEBHOOK_URL (for deployment notifications) [MASKED]"
        echo ""
        exit 0
    fi
    
    # Check if user is authenticated with GitLab
    if ! glab auth status &>/dev/null; then
        print_error "You are not authenticated with GitLab CLI."
        print_info "Run: glab auth login"
        exit 1
    fi
    
    echo "Setting up GitLab CI/CD variables..."
    echo ""
    
    # SonarCloud configuration
    print_info "🔍 SonarCloud Configuration"
    print_info "Sign up at https://sonarcloud.io and create a project"
    
    prompt_variable "SONAR_PROJECT_KEY" "Your SonarCloud project key" false false false
    prompt_variable "SONAR_ORGANIZATION" "Your SonarCloud organization" false false false
    prompt_variable "SONAR_TOKEN" "Your SonarCloud token" true false false
    
    # Slack configuration (optional)
    echo ""
    print_info "📢 Slack Notifications (Optional)"
    print_info "Create a Slack webhook URL for deployment notifications"
    
    prompt_variable "SLACK_WEBHOOK_URL" "Your Slack webhook URL" true false true
    
    echo ""
    print_status "GitLab CI/CD variables setup completed!"
    
    # Additional setup instructions
    echo ""
    print_info "📋 Additional Setup Steps:"
    echo ""
    echo "1. Enable GitLab Container Registry:"
    echo "   - Go to Project Settings > General > Visibility"
    echo "   - Enable Container Registry"
    echo ""
    echo "2. Configure environments (optional):"
    echo "   - Go to Deployments > Environments"
    echo "   - Create 'staging' and 'production' environments"
    echo "   - Set deployment URLs"
    echo ""
    echo "3. Set up branch protection (recommended):"
    echo "   - Go to Settings > Repository > Push Rules"
    echo "   - Protect main branch"
    echo "   - Require merge requests"
    echo ""
    echo "4. Configure merge request settings:"
    echo "   - Go to Settings > Merge requests"
    echo "   - Enable 'Delete source branch when merge request is accepted'"
    echo "   - Enable 'Squash commits when merge request is accepted'"
    echo ""
    
    print_status "Setup complete! Your GitLab CI/CD pipeline is ready to use."
    print_info "Push your code to trigger the first pipeline run."
}

# Run main function
main "$@"
