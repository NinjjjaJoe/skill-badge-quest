// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

/**
 * @title SkillBadgeNFT
 * @notice Multi-token skill badges for neuro-diverse learners
 * @dev Non-transferable badges (soul-bound) issued by mentors
 */
contract SkillBadgeNFT is ERC1155, AccessControl {
    
    bytes32 public constant MENTOR_ROLE = keccak256("MENTOR_ROLE");
    
    struct Badge {
        uint256 badgeId;
        string skillName;
        string category;       // "Math", "Reading", "Social"
        uint8 level;           // 1-5 proficiency
        string imageURI;
        bool active;
    }
    
    struct StudentBadge {
        uint256 badgeId;
        address student;
        address issuer;
        uint256 timestamp;
        string evidenceURI;    // IPFS link to work
    }
    
    /// @notice Badge ID => Badge metadata
    mapping(uint256 => Badge) public badges;
    
    /// @notice Student => list of earned badge IDs
    mapping(address => uint256[]) public studentBadges;
    
    /// @notice Badge ID => Student => StudentBadge details
    mapping(uint256 => mapping(address => StudentBadge)) public badgeDetails;
    
    uint256 public nextBadgeId = 1;
    uint256 public totalBadgesIssued;
    
    event BadgeCreated(uint256 indexed badgeId, string skillName, string category);
    event BadgeIssued(uint256 indexed badgeId, address indexed student, address indexed issuer);
    
    constructor() ERC1155("https://skillbadgequest.com/api/badge/{id}.json") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(MENTOR_ROLE, msg.sender);
    }
    
    /**
     * @notice Create a new badge type (admin only)
     */
    function createBadge(
        string calldata _skillName,
        string calldata _category,
        uint8 _level,
        string calldata _imageURI
    ) external onlyRole(DEFAULT_ADMIN_ROLE) returns (uint256) {
        uint256 badgeId = nextBadgeId++;
        
        badges[badgeId] = Badge({
            badgeId: badgeId,
            skillName: _skillName,
            category: _category,
            level: _level,
            imageURI: _imageURI,
            active: true
        });
        
        emit BadgeCreated(badgeId, _skillName, _category);
        return badgeId;
    }
    
    /**
     * @notice Issue badge to student (mentor only)
     */
    function issueBadge(
        address _student,
        uint256 _badgeId,
        string calldata _evidenceURI
    ) external onlyRole(MENTOR_ROLE) {
        require(_student != address(0), "Invalid student");
        require(badges[_badgeId].active, "Badge not active");
        require(balanceOf(_student, _badgeId) == 0, "Already earned");
        
        _mint(_student, _badgeId, 1, "");
        
        studentBadges[_student].push(_badgeId);
        
        badgeDetails[_badgeId][_student] = StudentBadge({
            badgeId: _badgeId,
            student: _student,
            issuer: msg.sender,
            timestamp: block.timestamp,
            evidenceURI: _evidenceURI
        });
        
        totalBadgesIssued++;
        
        emit BadgeIssued(_badgeId, _student, msg.sender);
    }
    
    /**
     * @notice Batch issue badges
     */
    function batchIssueBadges(
        address _student,
        uint256[] calldata _badgeIds,
        string[] calldata _evidenceURIs
    ) external onlyRole(MENTOR_ROLE) {
        require(_badgeIds.length == _evidenceURIs.length, "Length mismatch");
        
        for (uint256 i = 0; i < _badgeIds.length; i++) {
            if (balanceOf(_student, _badgeIds[i]) == 0) {
                issueBadge(_student, _badgeIds[i], _evidenceURIs[i]);
            }
        }
    }
    
    /**
     * @notice Get all badges earned by student
     */
    function getStudentBadges(address _student)
        external
        view
        returns (uint256[] memory)
    {
        return studentBadges[_student];
    }
    
    /**
     * @notice Override to make soul-bound (non-transferable)
     */
    function safeTransferFrom(
        address from,
        address to,
        uint256 id,
        uint256 amount,
        bytes memory data
    ) public virtual override {
        require(from == address(0), "Badges are non-transferable");
        super.safeTransferFrom(from, to, id, amount, data);
    }
    
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC1155, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
