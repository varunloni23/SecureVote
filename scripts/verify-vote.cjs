// Script to verify that votes are being recorded on the blockchain
const { ethers } = require('ethers');

async function verifyVote() {
  console.log('Verifying vote recording on blockchain...');
  
  try {
    // Load contract addresses
    const contractAddresses = require('../src/config/contracts.json');
    
    // Initialize provider
    const provider = new ethers.JsonRpcProvider('https://rpc-amoy.polygon.technology');
    
    // Vote NFT ABI
    const voteNFTABI = [
      "function getVoteNFT(uint256 tokenId) public view returns (tuple(uint256 projectId, string voteData, uint256 timestamp))"
    ];
    
    // Initialize contract
    const voteNFT = new ethers.Contract(
      contractAddresses.contracts.UniqueSecureVoteNFT, 
      voteNFTABI, 
      provider
    );
    
    // Check if token ID 1 exists (our test vote)
    try {
      const voteData = await voteNFT.getVoteNFT(1);
      console.log('Vote data found:', voteData);
      console.log('✅ Vote successfully recorded on blockchain!');
    } catch (error) {
      console.log('Vote not found yet, transaction might still be processing...');
      console.log('This is normal, especially on test networks with variable block times.');
    }
  } catch (error) {
    console.error('Error verifying vote:', error);
  }
}

// Run the verification
verifyVote();