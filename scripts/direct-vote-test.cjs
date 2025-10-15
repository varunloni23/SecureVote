// Direct test script using ethers.js to verify voting without MetaMask
const { ethers } = require('ethers');

async function testDirectVote() {
  console.log('Testing direct vote recording without MetaMask...');
  
  try {
    // Load contract addresses
    const contractAddresses = require('../src/config/contracts.json');
    
    // Initialize provider and signer
    const provider = new ethers.JsonRpcProvider('https://rpc-amoy.polygon.technology');
    const signer = new ethers.Wallet('0xd95a41a684ae6c1c3915f476422e0168847394062eaee3a6abb55e9949cac8c7', provider);
    
    // Vote NFT ABI
    const voteNFTABI = [
      "function mintVoteNFT(address to, uint256 projectId, string voteData) public returns (uint256)"
    ];
    
    // Initialize contract
    const voteNFT = new ethers.Contract(
      contractAddresses.contracts.UniqueSecureVoteNFT, 
      voteNFTABI, 
      signer
    );
    
    // Record a vote
    console.log('Recording vote for candidate 1 - Sarah Chen');
    
    const tx = await voteNFT.mintVoteNFT(
      "0x0000000000000000000000000000000000000000", 
      1, 
      "Voted for candidate 1 - Sarah Chen",
      {
        gasLimit: 500000,
        gasPrice: ethers.parseUnits('25', 'gwei')
      }
    );
    
    console.log('Transaction sent:', tx.hash);
    
    const receipt = await tx.wait();
    console.log('Transaction confirmed:', receipt.hash);
    console.log('Token ID:', receipt.logs[0].args.tokenId.toString());
    
    console.log('✅ Vote successfully recorded on blockchain!');
  } catch (error) {
    console.error('Error recording vote:', error);
  }
}

// Run the test
testDirectVote();