// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC20 {
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
    function transfer(address recipient, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract AngelVowWish {
    // ─── State ────────────────────────────────────────────────────────────────

    IERC20 public immutable usdc;

    uint256 public wishCount;

    struct Wish {
        address owner;
        uint256 goalAmount;     // in USDC (6 decimals)
        uint256 raisedAmount;
        uint256 deadline;
        bool released;
        bool refunded;
        bool exists;
    }

    // wishId => Wish
    mapping(uint256 => Wish) public wishes;

    // wishId => donor => amount
    mapping(uint256 => mapping(address => uint256)) public donations;

    // ─── Events ───────────────────────────────────────────────────────────────

    event WishCreated(
        uint256 indexed wishId,
        address indexed owner,
        uint256 goalAmount,
        uint256 deadline
    );

    event Donated(
        uint256 indexed wishId,
        address indexed donor,
        uint256 amount
    );

    event WishFulfilled(
        uint256 indexed wishId,
        address indexed owner,
        uint256 amount
    );

    event Refunded(
        uint256 indexed wishId,
        address indexed donor,
        uint256 amount
    );

    // ─── Constructor ──────────────────────────────────────────────────────────

    constructor(address _usdc) {
        usdc = IERC20(_usdc);
    }

    // ─── Functions ────────────────────────────────────────────────────────────

    function createWish(
        uint256 goalAmount,
        uint256 deadline
    ) external returns (uint256) {
        require(goalAmount > 0, "Goal must be greater than 0");
        require(deadline > block.timestamp, "Deadline must be in the future");

        uint256 wishId = ++wishCount;

        wishes[wishId] = Wish({
            owner: msg.sender,
            goalAmount: goalAmount,
            raisedAmount: 0,
            deadline: deadline,
            released: false,
            refunded: false,
            exists: true
        });

        emit WishCreated(wishId, msg.sender, goalAmount, deadline);

        return wishId;
    }

    function donate(uint256 wishId, uint256 amount) external {
        Wish storage wish = wishes[wishId];

        require(wish.exists, "Wish does not exist");
        require(!wish.released, "Wish already fulfilled");
        require(!wish.refunded, "Wish has been refunded");
        require(block.timestamp < wish.deadline, "Wish has expired");
        require(amount > 0, "Amount must be greater than 0");

        bool success = usdc.transferFrom(msg.sender, address(this), amount);
        require(success, "USDC transfer failed");

        wish.raisedAmount += amount;
        donations[wishId][msg.sender] += amount;

        emit Donated(wishId, msg.sender, amount);

        // Auto-release if goal is met
        if (wish.raisedAmount >= wish.goalAmount) {
            _release(wishId);
        }
    }

    function release(uint256 wishId) external {
        Wish storage wish = wishes[wishId];
        require(wish.exists, "Wish does not exist");
        require(msg.sender == wish.owner, "Only wish owner can release");
        require(wish.raisedAmount >= wish.goalAmount, "Goal not met");
        _release(wishId);
    }

    function refund(uint256 wishId) external {
        Wish storage wish = wishes[wishId];

        require(wish.exists, "Wish does not exist");
        require(!wish.released, "Wish already fulfilled");
        require(
            block.timestamp >= wish.deadline,
            "Wish has not expired yet"
        );

        uint256 amount = donations[wishId][msg.sender];
        require(amount > 0, "No donation to refund");

        donations[wishId][msg.sender] = 0;
        wish.raisedAmount -= amount;

        bool success = usdc.transfer(msg.sender, amount);
        require(success, "USDC refund failed");

        emit Refunded(wishId, msg.sender, amount);
    }

    // ─── Internal ─────────────────────────────────────────────────────────────

    function _release(uint256 wishId) internal {
        Wish storage wish = wishes[wishId];
        require(!wish.released, "Already released");

        wish.released = true;
        uint256 amount = wish.raisedAmount;

        bool success = usdc.transfer(wish.owner, amount);
        require(success, "USDC release failed");

        emit WishFulfilled(wishId, wish.owner, amount);
    }

    // ─── Views ────────────────────────────────────────────────────────────────

    function getWish(uint256 wishId) external view returns (Wish memory) {
        require(wishes[wishId].exists, "Wish does not exist");
        return wishes[wishId];
    }

    function getDonation(uint256 wishId, address donor) external view returns (uint256) {
        return donations[wishId][donor];
    }

    function isExpired(uint256 wishId) external view returns (bool) {
        return block.timestamp >= wishes[wishId].deadline;
    }

    function isFulfilled(uint256 wishId) external view returns (bool) {
        return wishes[wishId].released;
    }
}