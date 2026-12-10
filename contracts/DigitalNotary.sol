// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DigitalNotary {
    struct Document {
        string ipfsHash;
        string name;
        uint256 timestamp;
        address owner;
        string signature; // Added signature field
    }

    mapping(string => Document) public documents;  // IPFS hash → Document
    event DocumentAdded(string ipfsHash, string name, address indexed owner, uint256 timestamp, string signature);

    function addDocument(string memory _ipfsHash, string memory _name, string memory _signature) public {
        require(bytes(documents[_ipfsHash].ipfsHash).length == 0, "Document already exists");

        documents[_ipfsHash] = Document({
            ipfsHash: _ipfsHash,
            name: _name,
            timestamp: block.timestamp,
            owner: msg.sender,
            signature: _signature
        });

        emit DocumentAdded(_ipfsHash, _name, msg.sender, block.timestamp, _signature);
    }

    function getDocument(string memory _ipfsHash) public view returns (
        string memory, string memory, uint256, address, string memory
    ) {
        Document memory doc = documents[_ipfsHash];
        require(bytes(doc.ipfsHash).length != 0, "Document not found");
        return (
            doc.ipfsHash,
            doc.name,
            doc.timestamp,
            doc.owner,
            doc.signature
        );
    }

    function getSignature(string memory _ipfsHash) public view returns (string memory) {
    Document memory doc = documents[_ipfsHash];
    require(bytes(doc.ipfsHash).length != 0, "Document not found");
    return doc.signature;
    }

}
