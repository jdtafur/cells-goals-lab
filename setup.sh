#!/bin/bash
# Setup script for Cells Goals Lab project
# This script helps developers set up their development environment

set -e

echo "=========================================="
echo "Cells Goals Lab - Setup Script"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if NVM is installed
if [ ! -d "$HOME/.nvm" ]; then
    echo -e "${YELLOW}NVM is not installed. Installing NVM...${NC}"
    echo ""
    
    # Download and install NVM
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
    
    # Source NVM immediately
    export NVM_DIR="$HOME/.nvm"
    [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
    [ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"
    
    if [ -d "$HOME/.nvm" ]; then
        echo -e "${GREEN}✓ NVM installed successfully!${NC}"
    else
        echo -e "${RED}✗ NVM installation failed. Please check your internet connection and try again.${NC}"
        echo -e "${YELLOW}Manual installation: Visit https://github.com/nvm-sh/nvm#install--update-script${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}✓ NVM is already installed${NC}"
    export NVM_DIR="$HOME/.nvm"
    [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
fi

echo ""

# Check if the correct Node version is installed
NODE_VERSION=$(cat .nvmrc)
echo "Checking Node.js version (required: $NODE_VERSION)..."

if ! command -v nvm &> /dev/null; then
    echo -e "${RED}✗ NVM command not found. Please restart your terminal and run this script again.${NC}"
    echo -e "${YELLOW}Or manually run: source ~/.bashrc (or ~/.zshrc if using zsh)${NC}"
    exit 1
fi

# Install the required Node version if not already installed
if ! nvm list | grep -q "$NODE_VERSION"; then
    echo -e "${YELLOW}Installing Node.js $NODE_VERSION...${NC}"
    nvm install "$NODE_VERSION"
else
    echo -e "${GREEN}✓ Node.js $NODE_VERSION is already installed${NC}"
fi

# Use the required Node version
nvm use "$NODE_VERSION"

echo ""
echo -e "${GREEN}✓ Node.js version: $(node --version)${NC}"
echo -e "${GREEN}✓ npm version: $(npm --version)${NC}"
echo ""

# Install project dependencies
echo "Installing project dependencies..."
npm install

echo ""
echo -e "${GREEN}=========================================="
echo -e "✓ Setup completed successfully!"
echo -e "==========================================${NC}"
echo ""
echo "Next steps:"
echo "1. If this is your first time installing NVM, restart your terminal"
echo "2. Run 'nvm use' to activate the correct Node version"
echo "3. Run 'npm start' to start the development server"
echo ""
