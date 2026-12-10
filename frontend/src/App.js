import React, { useState } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ABI, CONTRACT_ADDRESS } from "./constants";
import './App.css';

function App() {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [file, setFile] = useState(null);
  const [hash, setHash] = useState('');
  const [signature, setSignature] = useState('');
  const [retrievedSignature, setRetrievedSignature] = useState('');
  const [retrieveIpfsHash, setRetrieveIpfsHash] = useState('');

  // 🚀 Connect Wallet
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();

        setProvider(provider);
        setAccount(address);

        const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
        setContract(contract);

        console.log('Connected:', address);
      } catch (error) {
        console.error('Error connecting wallet:', error);
      }
    } else {
      alert('Please install MetaMask!');
    }
  };

  // 📁 Handle File
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // 📌 Upload to IPFS via Pinata
  const uploadFile = async () => {
    if (!file) return alert('Please select a file first.');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('pinataMetadata', JSON.stringify({ name: file.name }));
    formData.append('pinataOptions', JSON.stringify({ cidVersion: 0 }));

    try {
      const res = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.REACT_APP_PINATA_JWT}`,
        },
        body: formData,
      });

      const resData = await res.json();
      const ipfsHash = resData.IpfsHash;
      setHash(ipfsHash);
      console.log('Uploaded to IPFS:', ipfsHash);
    } catch (error) {
      console.error('Upload error:', error);
    }
  };

  // 📌 Store document on-chain
  const addDocument = async (ipfsHash, fileName) => {
    try {
      const signer = await provider.getSigner();
      const tx = await contract.addDocument(ipfsHash, fileName);
      await tx.wait();
      alert("Document stored successfully on the blockchain!");
    } catch (err) {
      console.error("Error storing document:", err);
    }
  };

  // ✍️ Sign the IPFS hash and store signature
  const signFile = async () => {
    if (!account || !provider) return alert('Connect wallet first!');
    if (!hash) return alert('Upload file first!');

    try {
      const signer = await provider.getSigner();
      const signature = await signer.signMessage(hash);
      setSignature(signature);

      await contract.storeSignature(hash, signature);
      console.log('Signed & stored:', signature);
    } catch (error) {
      console.error('Signing error:', error);
    }
  };

  // 🔍 Retrieve signature
  const retrieveSignature = async () => {
    if (!retrieveIpfsHash) return alert('Enter IPFS hash');

    try {
      const storedSignature = await contract.getSignature(retrieveIpfsHash);
      setRetrievedSignature(storedSignature);
      console.log('Signature retrieved:', storedSignature);
    } catch (error) {
      console.error('Retrieve error:', error);
      alert('Could not retrieve signature.');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Digital Notary</h1>

        {account ? (
          <p>Connected: {account}</p>
        ) : (
          <button onClick={connectWallet}>Connect Wallet</button>
        )}

        <input type="file" onChange={handleFileChange} />
        <button onClick={uploadFile}>Upload File</button>

        {hash && (
          <div>
            <p><strong>IPFS Hash:</strong> {hash}</p>
            <button onClick={() => addDocument(hash, file.name)}>Store Document</button>
            <button onClick={signFile}>Sign File</button>
          </div>
        )}

        {signature && (
          <div>
            <p><strong>Signature:</strong> {signature}</p>
          </div>
        )}

        <hr />

        {/* <div>
          <input
            type="text"
            placeholder="Enter IPFS hash to retrieve signature"
            value={retrieveIpfsHash}
            onChange={(e) => setRetrieveIpfsHash(e.target.value)}
          />
          <button onClick={retrieveSignature}>Retrieve Signature</button>
        </div>

        {retrievedSignature && (
          <div>
            <p><strong>Retrieved Signature:</strong> {retrievedSignature}</p>
          </div>
        )} */}
      </header>
    </div>
  );
}

export default App;
