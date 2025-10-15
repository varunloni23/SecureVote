// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract ProjectRegistry is Ownable {
    struct Project {
        uint256 id;
        string name;
        string description;
        address owner;
        uint256 createdAt;
        bool isActive;
    }

    mapping(uint256 => Project) public projects;
    mapping(address => uint256[]) public userProjects;
    uint256 public projectCount;

    event ProjectRegistered(uint256 indexed projectId, string name, address indexed owner);
    event ProjectUpdated(uint256 indexed projectId, bool isActive);

    function registerProject(string memory _name, string memory _description) public {
        projectCount++;
        projects[projectCount] = Project({
            id: projectCount,
            name: _name,
            description: _description,
            owner: msg.sender,
            createdAt: block.timestamp,
            isActive: true
        });
        
        userProjects[msg.sender].push(projectCount);
        
        emit ProjectRegistered(projectCount, _name, msg.sender);
    }

    function getProject(uint256 _projectId) public view returns (Project memory) {
        return projects[_projectId];
    }

    function getUserProjects(address _user) public view returns (uint256[] memory) {
        return userProjects[_user];
    }

    function updateProjectStatus(uint256 _projectId, bool _isActive) public {
        require(projects[_projectId].owner == msg.sender || owner() == msg.sender, "Not authorized");
        projects[_projectId].isActive = _isActive;
        emit ProjectUpdated(_projectId, _isActive);
    }
}