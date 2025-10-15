# SecureVote Blockchain Integration

This document explains how to set up and deploy the blockchain components for the SecureVote voting system on the Polygon Amoy testnet.

## Architecture Overview

The SecureVote blockchain system consists of:

1. **Smart Contracts** (Solidity):
   - `ProjectRegistry.sol` - Registry for voting projects
   - `SecureVoteToken.sol` - Governance token (ERC-20)
   - `UniqueSecureVoteNFT.sol` - NFT for vote verification (ERC-721)
   - `PaymentDistributor.sol` - Distribution of rewards/funds
   - `VerificationOracle.sol` - Verification of voter eligibility

2. **Backend Services**:
   - Node.js with ethers.js for blockchain interactions
   - Python FastAPI with web3.py for alternative backend

3. **Frontend Integration**:
   - Web3.js for MetaMask connectivity
   - React components for wallet connection and voting

## Prerequisites

1. **MetaMask Wallet** with Polygon Amoy testnet configured
2. **Test MATIC** from the [Polygon Amoy Faucet](https://faucet.polygon.technology/)
3. **Node.js** (v16 or higher)
4. **Python** (v3.8 or higher)

## Setup Instructions

### 1. Smart Contract Deployment

1. Install dependencies:
   ```bash
   cd contracts
   npm install
   ```

2. Set environment variables in `.env`:
   ```env
   PRIVATE_KEY=your_wallet_private_key_here
   POLYGONSCAN_API_KEY=your_polygonscan_api_key_here
   ```

3. Compile contracts:
   ```bash
   npm run compile
   ```

4. Deploy to Polygon Amoy:
   ```bash
   npm run deploy
   ```

### 2. Backend Setup (Node.js)

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Set environment variables in `.env`:
   ```env
   RPC_URL=https://rpc-amoy.polygon.technology
   PRIVATE_KEY=your_wallet_private_key_here
   CHAIN_ID=80002
   PORT=3001
   ```

3. Start the server:
   ```bash
   npm start
   ```

### 3. Python Backend Setup

1. Install dependencies:
   ```bash
   cd python-backend
   pip install -r requirements.txt
   ```

2. Set environment variables in `.env`:
   ```env
   RPC_URL=https://rpc-amoy.polygon.technology
   PRIVATE_KEY=your_wallet_private_key_here
   CHAIN_ID=80002
   ```

3. Start the server:
   ```bash
   python main.py
   ```

### 4. Frontend Integration

The frontend is already configured to work with MetaMask and the deployed contracts. The contract addresses are stored in `src/config/contracts.json`.

## API Endpoints

### Node.js Backend (Port 3001)

- `POST /api/projects/register` - Register a new voting project
- `GET /api/projects/:id` - Get project details
- `POST /api/blockchain/mint` - Mint vote NFT
- `POST /api/verification/submit` - Submit verification
- `GET /api/contracts/status` - Get contract status

### Python Backend (Port 8000)

- `GET /api/blockchain/status` - Get blockchain status
- `POST /api/projects/register` - Register a new project

## Network Configuration

- **Network**: Polygon Amoy Testnet
- **Chain ID**: 80002
- **RPC URL**: https://rpc-amoy.polygon.technology
- **Block Explorer**: https://amoy.polygonscan.com
- **Currency**: MATIC

## Security Considerations

1. Never expose private keys in client-side code
2. Always validate transactions on the backend
3. Use proper gas estimation for transactions
4. Implement proper error handling and user feedback
5. Regularly update dependencies to patch security vulnerabilities

## Troubleshooting

1. **Network Connection Issues**:
   - Ensure MetaMask is connected to Polygon Amoy testnet
   - Verify RPC URL is correct
   - Check internet connectivity

2. **Transaction Failures**:
   - Ensure sufficient MATIC balance for gas fees
   - Check contract addresses in configuration
   - Verify function signatures in ABI

3. **Deployment Errors**:
   - Check private key permissions
   - Verify sufficient MATIC balance in deployer wallet
   - Confirm contract compilation succeeded

## Contract Addresses

After deployment, contract addresses will be saved to `src/config/contracts.json`:

```json
{
  "network": "amoy",
  "chainId": 80002,
  "rpcUrl": "https://rpc-amoy.polygon.technology",
  "blockExplorer": "https://amoy.polygonscan.com",
  "currency": "MATIC",
  "contracts": {
    "SecureVoteToken": "0x...",
    "ProjectRegistry": "0x...",
    "UniqueSecureVoteNFT": "0x...",
    "PaymentDistributor": "0x...",
    "VerificationOracle": "0x..."
  }
}
```