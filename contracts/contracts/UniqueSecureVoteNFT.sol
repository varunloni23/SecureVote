// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract UniqueSecureVoteNFT is ERC721, Ownable {
    using Counters for Counters.Counter;
    
    Counters.Counter private _tokenIdCounter;
    
    struct VoteNFT {
        uint256 projectId;
        string voteData;
        uint256 timestamp;
    }
    
    mapping(uint256 => VoteNFT) public voteNFTs;
    
    constructor() ERC721("SecureVoteNFT", "SVNFT") {}

    function mintVoteNFT(address to, uint256 projectId, string memory voteData) public onlyOwner returns (uint256) {
        _tokenIdCounter.increment();
        uint256 tokenId = _tokenIdCounter.current();
        
        _safeMint(to, tokenId);
        
        voteNFTs[tokenId] = VoteNFT({
            projectId: projectId,
            voteData: voteData,
            timestamp: block.timestamp
        });
        
        return tokenId;
    }
    
    function getVoteNFT(uint256 tokenId) public view returns (VoteNFT memory) {
        return voteNFTs[tokenId];
    }
}