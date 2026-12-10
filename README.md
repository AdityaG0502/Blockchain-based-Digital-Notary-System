# 🧾 Digital Notary DApp (Blockchain Document Verification)

A decentralized application (DApp) that allows users to upload documents to IPFS, sign them with their Ethereum wallet, and store verification data on the blockchain (Sepolia testnet). Users can later retrieve and verify the authenticity of documents.

## 🚀 Features

- Upload any document to IPFS (via Pinata).
- Sign the document's IPFS hash using your MetaMask wallet.
- Store the document's metadata and signature on the Ethereum blockchain.


---

## 🛠️ Tech Stack

- 📦 React.js (Frontend)
- 🧠 Solidity (Smart Contract)
- 🧪 Hardhat (Smart contract development)
- 🌐 Ethers.js (Ethereum interactions)
- 💾 IPFS via Pinata (Decentralized file storage)
- 🔗 Ethereum Sepolia Testnet
- 👛 MetaMask for Wallet connection

---
## 🧪 Prerequisites

- Node.js and npm
- MetaMask extension (with Sepolia ETH)
- Pinata account with a JWT key
- Hardhat (globally or locally installed)

## Steps to launch the project

- Install backend dependencies:
npm install

- Compile the contract:
npx hardhat compile

- Deploy the contract to Sepolia:
npx hardhat run scripts/deploy.cjs --network sepolia

- Note the deployed contract address and update it in frontend/src/constants.js.

- node scripts/uploadToIPFS.js

- cd frontend
npm install
npm start


Try running some of the following tasks:

```shell
npx hardhat help
npx hardhat test
REPORT_GAS=true npx hardhat test
npx hardhat node
npx hardhat ignition deploy ./ignition/modules/Lock.js
```
