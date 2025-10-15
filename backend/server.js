require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { ethers } = require('ethers');
const contractAddresses = require('../src/config/contracts.json');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize provider and signer
const provider = new ethers.providers.JsonRpcProvider(process.env.RPC_URL || contractAddresses.rpcUrl);
const signer = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// Load contract ABIs (these would be generated after compilation)
// For now, we'll use simplified contract interfaces
const projectRegistryABI = [
  "function registerProject(string name, string description) public",
  "function getProject(uint256 projectId) public view returns (tuple(uint256 id, string name, string description, address owner, uint256 createdAt, bool isActive))",
  "function updateProjectStatus(uint256 projectId, bool isActive) public"
];

const secureVoteTokenABI = [
  "function mint(address to, uint256 amount) public",
  "function balanceOf(address account) public view returns (uint256)"
];

const voteNFTABI = [
  "function mintVoteNFT(address to, uint256 projectId, string voteData) public returns (uint256)"
];

const verificationOracleABI = [
  "function submitVerification(uint256 projectId, bool isVerified, string metadata) public",
  "function isProjectVerified(uint256 projectId) public view returns (bool)"
];

// Initialize contracts
const projectRegistry = new ethers.Contract(
  contractAddresses.contracts.ProjectRegistry, 
  projectRegistryABI, 
  signer
);

const secureVoteToken = new ethers.Contract(
  contractAddresses.contracts.SecureVoteToken, 
  secureVoteTokenABI, 
  signer
);

const voteNFT = new ethers.Contract(
  contractAddresses.contracts.UniqueSecureVoteNFT, 
  voteNFTABI, 
  signer
);

const verificationOracle = new ethers.Contract(
  contractAddresses.contracts.VerificationOracle,
  verificationOracleABI,
  signer
);

// API Routes
app.get('/', (req, res) => {
  res.json({ message: 'SecureVote Backend API' });
});

// Register a new project
app.post('/api/projects/register', async (req, res) => {
  try {
    const { name, description } = req.body;
    
    // Use fixed gas price to avoid issues
    const tx = await projectRegistry.registerProject(name, description, {
      gasLimit: 500000,
      gasPrice: ethers.utils.parseUnits('25', 'gwei')
    });
    
    const receipt = await tx.wait();
    
    res.json({
      success: true,
      transactionHash: receipt.transactionHash,
      projectId: receipt.events[0].args.projectId.toString()
    });
  } catch (error) {
    console.error('Error registering project:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Get project by ID
app.get('/api/projects/:id', async (req, res) => {
  try {
    const projectId = req.params.id;
    const project = await projectRegistry.getProject(projectId);
    
    res.json({
      success: true,
      project: {
        id: project.id.toString(),
        name: project.name,
        description: project.description,
        owner: project.owner,
        createdAt: project.createdAt.toString(),
        isActive: project.isActive
      }
    });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Mint vote NFT - this is where votes are recorded on blockchain
app.post('/api/blockchain/mint', async (req, res) => {
  try {
    const { to, projectId, voteData } = req.body;
    
    // For demo purposes, we'll use a placeholder address
    const voterAddress = to === "0x0000000000000000000000000000000000000000" 
      ? "0x0000000000000000000000000000000000000000" 
      : to;
    
    console.log(`Recording vote: ${voteData} for project ${projectId}`);
    
    // Use fixed gas price to avoid issues
    const tx = await voteNFT.mintVoteNFT(voterAddress, projectId, voteData, {
      gasLimit: 500000,
      gasPrice: ethers.utils.parseUnits('25', 'gwei')
    });
    
    const receipt = await tx.wait();
    
    console.log(`Vote recorded with transaction hash: ${receipt.transactionHash}`);
    
    res.json({
      success: true,
      transactionHash: receipt.transactionHash,
      tokenId: receipt.events[0].args.tokenId.toString()
    });
  } catch (error) {
    console.error('Error minting vote NFT:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Submit verification
app.post('/api/verification/submit', async (req, res) => {
  try {
    const { projectId, isVerified, metadata } = req.body;
    
    // Use fixed gas price to avoid issues
    const tx = await verificationOracle.submitVerification(projectId, isVerified, metadata, {
      gasLimit: 500000,
      gasPrice: ethers.utils.parseUnits('25', 'gwei')
    });
    
    const receipt = await tx.wait();
    
    res.json({
      success: true,
      transactionHash: receipt.transactionHash
    });
  } catch (error) {
    console.error('Error submitting verification:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Get contract status
app.get('/api/contracts/status', async (req, res) => {
  try {
    const blockNumber = await provider.getBlockNumber();
    
    res.json({
      success: true,
      network: contractAddresses.network,
      chainId: contractAddresses.chainId,
      blockNumber: blockNumber,
      contracts: contractAddresses.contracts
    });
  } catch (error) {
    console.error('Error getting contract status:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`SecureVote backend server running on port ${PORT}`);
  console.log(`Network: ${contractAddresses.network} (${contractAddresses.chainId})`);
});