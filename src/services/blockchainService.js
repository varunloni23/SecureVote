import Web3 from 'web3';
import contractAddresses from '../config/contracts.json';

let web3;
let projectRegistryContract;
let secureVoteTokenContract;
let voteNFTContract;

// Contract ABIs (simplified for now)
const projectRegistryABI = [
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "name",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "description",
        "type": "string"
      }
    ],
    "name": "registerProject",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "projectId",
        "type": "uint256"
      }
    ],
    "name": "getProject",
    "outputs": [
      {
        "components": [
          {
            "internalType": "uint256",
            "name": "id",
            "type": "uint256"
          },
          {
            "internalType": "string",
            "name": "name",
            "type": "string"
          },
          {
            "internalType": "string",
            "name": "description",
            "type": "string"
          },
          {
            "internalType": "address",
            "name": "owner",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "createdAt",
            "type": "uint256"
          },
          {
            "internalType": "bool",
            "name": "isActive",
            "type": "bool"
          }
        ],
        "internalType": "struct ProjectRegistry.Project",
        "name": "",
        "type": "tuple"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

const secureVoteTokenABI = [
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "to",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      }
    ],
    "name": "mint",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

const voteNFTABI = [
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "to",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "projectId",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "voteData",
        "type": "string"
      }
    ],
    "name": "mintVoteNFT",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

// Initialize Web3
export const initWeb3 = async () => {
  if (window.ethereum) {
    web3 = new Web3(window.ethereum);
    try {
      // Request account access if needed
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      // Initialize contracts
      projectRegistryContract = new web3.eth.Contract(
        projectRegistryABI,
        contractAddresses.contracts.ProjectRegistry
      );
      
      secureVoteTokenContract = new web3.eth.Contract(
        secureVoteTokenABI,
        contractAddresses.contracts.SecureVoteToken
      );
      
      voteNFTContract = new web3.eth.Contract(
        voteNFTABI,
        contractAddresses.contracts.UniqueSecureVoteNFT
      );
      
      return true;
    } catch (error) {
      console.error('User denied account access', error);
      return false;
    }
  } else {
    console.error('MetaMask not detected');
    return false;
  }
};

// Get current account
export const getCurrentAccount = async () => {
  if (web3) {
    const accounts = await web3.eth.getAccounts();
    return accounts[0];
  }
  return null;
};

// Register a project
export const registerProject = async (name, description) => {
  if (!projectRegistryContract) {
    throw new Error('Contract not initialized');
  }
  
  const account = await getCurrentAccount();
  if (!account) {
    throw new Error('No account found');
  }
  
  try {
    const gas = await projectRegistryContract.methods.registerProject(name, description).estimateGas({ from: account });
    const result = await projectRegistryContract.methods.registerProject(name, description).send({ 
      from: account, 
      gas 
    });
    return result;
  } catch (error) {
    console.error('Error registering project:', error);
    throw error;
  }
};

// Get project by ID
export const getProject = async (projectId) => {
  if (!projectRegistryContract) {
    throw new Error('Contract not initialized');
  }
  
  try {
    const project = await projectRegistryContract.methods.getProject(projectId).call();
    return project;
  } catch (error) {
    console.error('Error fetching project:', error);
    throw error;
  }
};

// Mint vote NFT
export const mintVoteNFT = async (to, projectId, voteData) => {
  if (!voteNFTContract) {
    throw new Error('Contract not initialized');
  }
  
  const account = await getCurrentAccount();
  if (!account) {
    throw new Error('No account found');
  }
  
  try {
    const gas = await voteNFTContract.methods.mintVoteNFT(to, projectId, voteData).estimateGas({ from: account });
    const result = await voteNFTContract.methods.mintVoteNFT(to, projectId, voteData).send({ 
      from: account, 
      gas 
    });
    return result;
  } catch (error) {
    console.error('Error minting vote NFT:', error);
    throw error;
  }
};

// Check if MetaMask is connected to the correct network
export const checkNetwork = async () => {
  if (web3) {
    const chainId = await web3.eth.getChainId();
    return chainId === contractAddresses.chainId;
  }
  return false;
};

// Switch to the correct network
export const switchNetwork = async () => {
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: `0x${contractAddresses.chainId.toString(16)}` }],
    });
    return true;
  } catch (switchError) {
    // This error code indicates that the chain has not been added to MetaMask.
    if (switchError.code === 4902) {
      try {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [
            {
              chainId: `0x${contractAddresses.chainId.toString(16)}`,
              chainName: 'Polygon Amoy Testnet',
              rpcUrls: [contractAddresses.rpcUrl],
              nativeCurrency: {
                name: 'MATIC',
                symbol: 'MATIC',
                decimals: 18,
              },
              blockExplorerUrls: [contractAddresses.blockExplorer],
            },
          ],
        });
        return true;
      } catch (addError) {
        console.error('Error adding network:', addError);
        return false;
      }
    }
    console.error('Error switching network:', switchError);
    return false;
  }
};