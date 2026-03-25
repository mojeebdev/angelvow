// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC20 {
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
    function transfer(address recipient, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract AngelVowVault {
    IERC20 public immutable usdc;

    uint256 public vaultCount;

    struct Vault {
        address creator;
        string name;
        uint256 contributionAmount;  // fixed amount per person
        uint256 maxMembers;          // max number of members
        uint256 winnerCount;         // how many winners
        uint256 deadline;            // when distribution triggers
        uint256 balance;
        bool distributed;
        bool exists;
    }

    mapping(uint256 => Vault) public vaults;
    mapping(uint256 => address[]) public memberList;
    mapping(uint256 => mapping(address => bool)) public members;
    mapping(uint256 => mapping(address => bool)) public refunded;
    mapping(uint256 => address[]) public winners;

    event VaultCreated(
        uint256 indexed vaultId,
        address indexed creator,
        string name,
        uint256 contributionAmount,
        uint256 maxMembers,
        uint256 winnerCount,
        uint256 deadline
    );

    event MemberJoined(
        uint256 indexed vaultId,
        address indexed member,
        uint256 amount
    );

    event Distributed(
        uint256 indexed vaultId,
        address[] winners,
        uint256 amountEach
    );

    event Refunded(
        uint256 indexed vaultId,
        address indexed member,
        uint256 amount
    );

    constructor(address _usdc) {
        usdc = IERC20(_usdc);
    }

    function createVault(
        string calldata name,
        uint256 contributionAmount,
        uint256 maxMembers,
        uint256 winnerCount,
        uint256 deadline
    ) external returns (uint256) {
        require(bytes(name).length > 0, "Name cannot be empty");
        require(contributionAmount > 0, "Contribution must be greater than 0");
        require(maxMembers >= 2, "Need at least 2 members");
        require(winnerCount >= 1, "Need at least 1 winner");
        require(winnerCount < maxMembers, "Winners must be less than max members");
        require(deadline > block.timestamp, "Deadline must be in the future");

        uint256 vaultId = ++vaultCount;

        vaults[vaultId] = Vault({
            creator: msg.sender,
            name: name,
            contributionAmount: contributionAmount,
            maxMembers: maxMembers,
            winnerCount: winnerCount,
            deadline: deadline,
            balance: 0,
            distributed: false,
            exists: true
        });

        emit VaultCreated(
            vaultId,
            msg.sender,
            name,
            contributionAmount,
            maxMembers,
            winnerCount,
            deadline
        );

        return vaultId;
    }

    function join(uint256 vaultId) external {
        Vault storage vault = vaults[vaultId];

        require(vault.exists, "Vault does not exist");
        require(!vault.distributed, "Vault already distributed");
        require(block.timestamp < vault.deadline, "Vault deadline has passed");
        require(!members[vaultId][msg.sender], "Already a member");
        require(memberList[vaultId].length < vault.maxMembers, "Vault is full");

        bool success = usdc.transferFrom(
            msg.sender,
            address(this),
            vault.contributionAmount
        );
        require(success, "USDC transfer failed");

        members[vaultId][msg.sender] = true;
        memberList[vaultId].push(msg.sender);
        vault.balance += vault.contributionAmount;

        emit MemberJoined(vaultId, msg.sender, vault.contributionAmount);
    }

    function distribute(uint256 vaultId) external {
        Vault storage vault = vaults[vaultId];

        require(vault.exists, "Vault does not exist");
        require(!vault.distributed, "Already distributed");
        require(block.timestamp >= vault.deadline, "Deadline not reached yet");
        require(memberList[vaultId].length >= 2, "Not enough members");

        uint256 totalMembers = memberList[vaultId].length;
        uint256 winnerCount = vault.winnerCount > totalMembers
            ? totalMembers
            : vault.winnerCount;

        // Pseudo-random winner selection
        // NOTE: This is not cryptographically secure — fine for low-stakes vaults
        // For high-value vaults, integrate Chainlink VRF in v2
        address[] memory selected = _selectWinners(vaultId, totalMembers, winnerCount);

        uint256 amountEach = vault.balance / winnerCount;
        vault.distributed = true;
        vault.balance = 0;

        for (uint256 i = 0; i < winnerCount; i++) {
            winners[vaultId].push(selected[i]);
            bool success = usdc.transfer(selected[i], amountEach);
            require(success, "USDC transfer failed");
        }

        emit Distributed(vaultId, selected, amountEach);
    }

    function refund(uint256 vaultId) external {
        Vault storage vault = vaults[vaultId];

        require(vault.exists, "Vault does not exist");
        require(!vault.distributed, "Vault already distributed");
        require(
            block.timestamp >= vault.deadline,
            "Deadline not reached yet"
        );
        require(members[vaultId][msg.sender], "Not a member");
        require(!refunded[vaultId][msg.sender], "Already refunded");

        refunded[vaultId][msg.sender] = true;
        vault.balance -= vault.contributionAmount;

        bool success = usdc.transfer(msg.sender, vault.contributionAmount);
        require(success, "USDC refund failed");

        emit Refunded(vaultId, msg.sender, vault.contributionAmount);
    }

    // ─── Internal ─────────────────────────────────────────────────────────────

    function _selectWinners(
        uint256 vaultId,
        uint256 totalMembers,
        uint256 winnerCount
    ) internal view returns (address[] memory) {
        address[] memory pool = memberList[vaultId];
        address[] memory selected = new address[](winnerCount);
        bool[] memory picked = new bool[](totalMembers);

        uint256 found = 0;
        uint256 nonce = 0;

        while (found < winnerCount) {
            uint256 index = uint256(
                keccak256(
                    abi.encodePacked(
                        block.timestamp,
                        block.prevrandao,
                        vaultId,
                        nonce
                    )
                )
            ) % totalMembers;

            if (!picked[index]) {
                picked[index] = true;
                selected[found] = pool[index];
                found++;
            }
            nonce++;
        }

        return selected;
    }

    // ─── Views ────────────────────────────────────────────────────────────────

    function getVault(uint256 vaultId) external view returns (Vault memory) {
        require(vaults[vaultId].exists, "Vault does not exist");
        return vaults[vaultId];
    }

    function getMembers(uint256 vaultId) external view returns (address[] memory) {
        return memberList[vaultId];
    }

    function getWinners(uint256 vaultId) external view returns (address[] memory) {
        return winners[vaultId];
    }

    function isMember(uint256 vaultId, address account) external view returns (bool) {
        return members[vaultId][account];
    }

    function getMemberCount(uint256 vaultId) external view returns (uint256) {
        return memberList[vaultId].length;
    }

    function isWinner(uint256 vaultId, address account) external view returns (bool) {
        address[] memory w = winners[vaultId];
        for (uint256 i = 0; i < w.length; i++) {
            if (w[i] == account) return true;
        }
        return false;
    }
}
