// Simple test script to verify blockchain integration
const { ethers } = require('ethers');
const contractConfig = require('../src/config/contracts.json');

async function testBlockchainConnection() {
  console.log('=== Blockchain Integration Test ===');
  
  try {
    // Initialize provider
    const provider = new ethers.providers.JsonRpcProvider(contractConfig.rpcUrl);
    
    // Check network connection
    const network = await provider.getNetwork();
    console.log(`Connected to network: ${network.name} (chainId: ${network.chainId})`);
    
    // Check block number
    const blockNumber = await provider.getBlockNumber();
    console.log(`Current block number: ${blockNumber}`);
    
    // Verify contract addresses
    console.log('\nContract Addresses:');
    for (const [name, address] of Object.entries(contractConfig.contracts)) {
      if (address && address.length > 0) {
        console.log(`✓ ${name}: ${address}`);
      } else {
        console.log(`✗ ${name}: Not deployed`);
      }
    }
    
    console.log('\n✅ Blockchain integration test completed successfully!');
  } catch (error) {
    console.error('❌ Blockchain integration test failed:', error.message);
  }
}

// Run the test
testBlockchainConnection();