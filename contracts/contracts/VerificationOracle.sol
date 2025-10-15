// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract VerificationOracle is Ownable {
    struct VerificationRecord {
        uint256 projectId;
        address verifier;
        bool isVerified;
        string metadata;
        uint256 timestamp;
    }
    
    mapping(uint256 => VerificationRecord) public verificationRecords;
    mapping(uint256 => bool) public projectVerified;
    
    event ProjectVerified(uint256 indexed projectId, address indexed verifier, bool isVerified);
    
    function submitVerification(
        uint256 _projectId, 
        bool _isVerified, 
        string memory _metadata
    ) public onlyOwner {
        verificationRecords[_projectId] = VerificationRecord({
            projectId: _projectId,
            verifier: msg.sender,
            isVerified: _isVerified,
            metadata: _metadata,
            timestamp: block.timestamp
        });
        
        projectVerified[_projectId] = _isVerified;
        
        emit ProjectVerified(_projectId, msg.sender, _isVerified);
    }
    
    function isProjectVerified(uint256 _projectId) public view returns (bool) {
        return projectVerified[_projectId];
    }
    
    function getVerificationRecord(uint256 _projectId) public view returns (VerificationRecord memory) {
        return verificationRecords[_projectId];
    }
}