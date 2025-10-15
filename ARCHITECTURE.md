# SecureVote Blockchain Architecture

```mermaid
graph TB
    A[User Interface] --> B[Frontend React App]
    B --> C[Web3.js Integration]
    C --> D[MetaMask Wallet]
    D --> E[Polygon Amoy Testnet]
    
    F[Node.js Backend] --> G[ethers.js]
    G --> E
    
    H[Python Backend] --> I[web3.py]
    I --> E
    
    E --> J[Smart Contracts]
    J --> K[ProjectRegistry]
    J --> L[SecureVoteToken]
    J --> M[UniqueSecureVoteNFT]
    J --> N[PaymentDistributor]
    J --> O[VerificationOracle]
    
    P[API Layer] --> F
    P --> H
    P --> B
    
    subgraph Blockchain
        E
        J
        K
        L
        M
        N
        O
    end
    
    subgraph Frontend
        A
        B
        C
        D
    end
    
    subgraph Backend
        F
        G
        H
        I
        P
    end
```

## Component Descriptions

### Frontend (React + Web3.js)
- User interface for voting
- MetaMask wallet integration
- Real-time blockchain status updates

### Backend Services

#### Node.js API (ethers.js)
- REST API for blockchain operations
- Transaction signing and management
- Contract interaction layer

#### Python API (web3.py)
- Alternative backend implementation
- Data processing and analytics
- Verification services

### Smart Contracts
- **ProjectRegistry**: Manages voting projects and candidates
- **SecureVoteToken**: Governance token for voting rights
- **UniqueSecureVoteNFT**: Immutable vote records as NFTs
- **PaymentDistributor**: Handles reward distribution
- **VerificationOracle**: Validates voter eligibility

### Polygon Amoy Testnet
- Ethereum-compatible testnet
- Low-cost transaction fees
- Realistic network conditions for testing