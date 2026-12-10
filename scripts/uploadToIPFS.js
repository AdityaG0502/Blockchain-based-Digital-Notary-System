import axios from "axios";
import FormData from "form-data";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const PINATA_API_KEY = process.env.PINATA_API_KEY;
const PINATA_SECRET_KEY = process.env.PINATA_SECRET_KEY;

const uploadToPinata = async (filePath) => {
    try {
        const formData = new FormData();
        formData.append("file", fs.createReadStream(filePath));

        const response = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
            maxBodyLength: "Infinity",
            headers: {
                "Content-Type": `multipart/form-data; boundary=${formData._boundary}`,
                pinata_api_key: PINATA_API_KEY,
                pinata_secret_api_key: PINATA_SECRET_KEY
            }
        });

        console.log(`✅ File uploaded to IPFS: ${response.data.IpfsHash}`);
        return response.data.IpfsHash;
    } catch (error) {
        console.error("❌ Error uploading to IPFS:", error);
        throw error;
    }
};

// Example usage
const filePath = "./test-document.txt";  // Replace with your file path

uploadToPinata(filePath)
    .then((ipfsHash) => console.log(`Uploaded IPFS Hash: ${ipfsHash}`))
    .catch((error) => console.error("Upload failed:", error));
