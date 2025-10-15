// Test script to verify voting without MetaMask
async function testVote() {
  console.log('Testing vote recording without MetaMask...');
  
  try {
    // Simulate a vote for candidate 1
    const voteData = {
      to: "0x0000000000000000000000000000000000000000",
      projectId: 1,
      voteData: "Voted for candidate 1 - Sarah Chen"
    };
    
    console.log('Sending vote data:', voteData);
    
    const response = await fetch('http://localhost:3001/api/blockchain/mint', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(voteData),
    });
    
    const result = await response.json();
    console.log('Vote recording result:', result);
    
    if (result.success) {
      console.log('✅ Vote successfully recorded on blockchain!');
      console.log('Transaction hash:', result.transactionHash);
    } else {
      console.log('❌ Failed to record vote:', result.error);
    }
  } catch (error) {
    console.error('Error testing vote:', error);
  }
}

// Run the test
testVote();