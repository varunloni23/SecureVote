const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await deployer.getBalance()).toString());

  try {
    // Deploy SecureVoteToken
    console.log("Deploying SecureVoteToken...");
    const SecureVoteToken = await ethers.getContractFactory("SecureVoteToken");
    const initialSupply = ethers.utils.parseEther("1000000"); // 1,000,000 tokens
    const token = await SecureVoteToken.deploy(initialSupply);
    console.log("SecureVoteToken transaction hash:", token.deployTransaction.hash);
    await token.deployed();
    console.log("SecureVoteToken deployed to:", token.address);

    // Deploy ProjectRegistry
    console.log("Deploying ProjectRegistry...");
    const ProjectRegistry = await ethers.getContractFactory("ProjectRegistry");
    const projectRegistry = await ProjectRegistry.deploy();
    console.log("ProjectRegistry transaction hash:", projectRegistry.deployTransaction.hash);
    await projectRegistry.deployed();
    console.log("ProjectRegistry deployed to:", projectRegistry.address);

    // Deploy UniqueSecureVoteNFT
    console.log("Deploying UniqueSecureVoteNFT...");
    const UniqueSecureVoteNFT = await ethers.getContractFactory("UniqueSecureVoteNFT");
    const voteNFT = await UniqueSecureVoteNFT.deploy();
    console.log("UniqueSecureVoteNFT transaction hash:", voteNFT.deployTransaction.hash);
    await voteNFT.deployed();
    console.log("UniqueSecureVoteNFT deployed to:", voteNFT.address);

    // Deploy PaymentDistributor
    console.log("Deploying PaymentDistributor...");
    const PaymentDistributor = await ethers.getContractFactory("PaymentDistributor");
    const paymentDistributor = await PaymentDistributor.deploy(token.address);
    console.log("PaymentDistributor transaction hash:", paymentDistributor.deployTransaction.hash);
    await paymentDistributor.deployed();
    console.log("PaymentDistributor deployed to:", paymentDistributor.address);

    // Deploy VerificationOracle
    console.log("Deploying VerificationOracle...");
    const VerificationOracle = await ethers.getContractFactory("VerificationOracle");
    const verificationOracle = await VerificationOracle.deploy();
    console.log("VerificationOracle transaction hash:", verificationOracle.deployTransaction.hash);
    await verificationOracle.deployed();
    console.log("VerificationOracle deployed to:", verificationOracle.address);

    // Save contract addresses to a file
    const fs = require("fs");
    const contracts = {
      network: "amoy",
      chainId: 80002,
      rpcUrl: "https://rpc-amoy.polygon.technology",
      blockExplorer: "https://amoy.polygonscan.com",
      currency: "MATIC",
      contracts: {
        SecureVoteToken: token.address,
        ProjectRegistry: projectRegistry.address,
        UniqueSecureVoteNFT: voteNFT.address,
        PaymentDistributor: paymentDistributor.address,
        VerificationOracle: verificationOracle.address
      }
    };

    fs.writeFileSync("../src/config/contracts.json", JSON.stringify(contracts, null, 2));
    console.log("Contract addresses saved to ../src/config/contracts.json");
  } catch (error) {
    console.error("Deployment failed:", error);
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });