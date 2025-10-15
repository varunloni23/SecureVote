from fastapi import FastAPI
from web3 import Web3
import json
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="SecureVote Python API", version="1.0.0")

# Load contract addresses
with open('../src/config/contracts.json') as f:
    contract_config = json.load(f)

# Initialize Web3 connection
RPC_URL = os.getenv('RPC_URL', contract_config['rpcUrl'])
w3 = Web3(Web3.HTTPProvider(RPC_URL))

# Check connection
if w3.is_connected():
    print("Connected to Polygon Amoy testnet")
else:
    print("Failed to connect to Polygon Amoy testnet")

# Load contract ABIs (these would be generated after compilation)
# For now, we'll use simplified contract interfaces
project_registry_abi = [
    {
        "inputs": [{"internalType": "string", "name": "name", "type": "string"}, 
                  {"internalType": "string", "name": "description", "type": "string"}],
        "name": "registerProject",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
]

# Initialize contracts
project_registry_address = contract_config['contracts']['ProjectRegistry']
project_registry = w3.eth.contract(address=project_registry_address, abi=project_registry_abi)

@app.get("/")
def read_root():
    return {"message": "SecureVote Python API"}

@app.get("/api/blockchain/status")
def get_blockchain_status():
    block_number = w3.eth.block_number
    return {
        "network": contract_config['network'],
        "chain_id": contract_config['chainId'],
        "block_number": block_number,
        "connected": w3.is_connected()
    }

@app.post("/api/projects/register")
def register_project(name: str, description: str):
    # This is a simplified example - in practice, you would need to sign transactions
    # with a private key and handle gas estimation
    return {
        "message": "Project registration request received",
        "project_name": name,
        "project_description": description
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)