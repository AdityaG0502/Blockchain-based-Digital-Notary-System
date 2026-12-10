const dotenv = require("dotenv");
dotenv.config();

require("@nomicfoundation/hardhat-toolbox");

// Load environment variables
const SEPOLIA_URL = process.env.SEPOLIA_URL;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY;
const PINATA_API_KEY = process.env.PINATA_API_KEY;
const PINATA_SECRET_KEY = process.env.PINATA_SECRET_KEY;

console.log("SEPOLIA_URL:", process.env.SEPOLIA_URL);
console.log("PRIVATE_KEY:", process.env.PRIVATE_KEY);
console.log("ETHERSCAN_API_KEY:", process.env.ETHERSCAN_API_KEY);

if (!SEPOLIA_URL || !PRIVATE_KEY || !ETHERSCAN_API_KEY || !PINATA_API_KEY || !PINATA_SECRET_KEY) {
  console.error("❌ Missing environment variables. Check your .env file.");
  process.exit(1);
}

module.exports = {
  solidity: "0.8.20",
  networks: {
    sepolia: {
      url: SEPOLIA_URL,
      accounts: [PRIVATE_KEY],
      gas: 2100000,            // ✅ Lower gas limit
      gasPrice: 10000000000,
    },
  },
  etherscan: {
    apiKey: ETHERSCAN_API_KEY,
  },
};





