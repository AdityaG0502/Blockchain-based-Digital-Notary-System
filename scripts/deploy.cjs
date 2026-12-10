const { ethers } = require("hardhat");

async function main() {
  const DigitalNotary = await ethers.getContractFactory("DigitalNotary");
  console.log("Deploying DigitalNotary...");

  const digitalNotary = await DigitalNotary.deploy();
  await digitalNotary.waitForDeployment();

  const contractAddress = await digitalNotary.getAddress();
  console.log(`✅ Contract deployed to: ${contractAddress}`);
}
console.log(`Wallet Address: ${new ethers.Wallet(process.env.PRIVATE_KEY).address}`);

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
