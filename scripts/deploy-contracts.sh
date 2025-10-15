#!/bin/bash

# Deploy SecureVote smart contracts to Polygon Amoy testnet

echo "=== SecureVote Contract Deployment ==="
echo "Deploying to Polygon Amoy Testnet..."
echo ""

# Check if we're in the right directory
if [ ! -d "contracts" ]; then
  echo "Error: contracts directory not found. Please run this script from the project root."
  exit 1
fi

# Navigate to contracts directory
cd contracts

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "Installing contract dependencies..."
  npm install
  echo ""
fi

# Check for environment variables
if [ -z "$PRIVATE_KEY" ]; then
  echo "Warning: PRIVATE_KEY environment variable not set."
  echo "Please set your private key in the .env file or as an environment variable."
  echo ""
fi

# Compile contracts
echo "Compiling contracts..."
npx hardhat compile
echo ""

# Deploy contracts
echo "Deploying contracts to Polygon Amoy testnet..."
npx hardhat run scripts/deploy.js --network amoy
echo ""

echo "Deployment complete!"
echo "Contract addresses have been saved to src/config/contracts.json"
echo ""
echo "Next steps:"
echo "1. Update your .env files with the correct PRIVATE_KEY"
echo "2. Start the backend services:"
echo "   - cd backend && npm start"
echo "   - cd python-backend && python main.py"
echo "3. Start the frontend: npm run dev"