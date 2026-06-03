// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Rental {

struct Asset {
    uint256 id;
    string name;

    uint256 rentalPrice;
    uint256 deposit;

    address payable owner;
    address renter;

    bool rented;
}

struct RentalHistory {
    uint256 assetId;
    string assetName;

    address renter;

    uint256 rentalFee;
    uint256 depositFee;

    uint256 timestamp;
}

uint256 public assetCount;

mapping(uint256 => Asset) public assets;

mapping(address => uint256) public balances;

RentalHistory[] private histories;

function addAsset(
    string memory _name,
    uint256 _rentalPrice,
    uint256 _deposit
) public {

    assetCount++;

    assets[assetCount] = Asset(
        assetCount,
        _name,
        _rentalPrice,
        _deposit,
        payable(msg.sender),
        address(0),
        false
    );
}

function rentAsset(
    uint256 _id
) public payable {

    Asset storage asset =
        assets[_id];

    require(
        asset.id != 0,
        "Asset not found"
    );

    require(
        !asset.rented,
        "Already rented"
    );

    uint256 total =
        asset.rentalPrice +
        asset.deposit;

    require(
        msg.value >= total,
        "Not enough ETH"
    );

    balances[
        asset.owner
    ] += asset.rentalPrice;

    asset.renter =
        msg.sender;

    asset.rented =
        true;

    histories.push(
        RentalHistory(
            asset.id,
            asset.name,
            msg.sender,
            asset.rentalPrice,
            asset.deposit,
            block.timestamp
        )
    );
}

function returnAsset(
    uint256 _id
) public {

    Asset storage asset =
        assets[_id];

    require(
        asset.renter ==
        msg.sender,
        "Not renter"
    );

    payable(msg.sender)
        .transfer(
            asset.deposit
        );

    asset.renter =
        address(0);

    asset.rented =
        false;
}

function withdraw() public {

    uint256 amount =
        balances[msg.sender];

    require(
        amount > 0,
        "No balance"
    );

    balances[msg.sender] = 0;

    payable(msg.sender)
        .transfer(amount);
}

function getAsset(
    uint256 _id
)
    public
    view
    returns(
        uint256,
        string memory,
        uint256,
        uint256,
        address,
        address,
        bool
    )
{
    Asset memory a =
        assets[_id];

    return (
        a.id,
        a.name,
        a.rentalPrice,
        a.deposit,
        a.owner,
        a.renter,
        a.rented
    );
}

function getHistoryCount()
    public
    view
    returns(uint256)
{
    return histories.length;
}

function getHistory(
    uint256 index
)
    public
    view
    returns(
        uint256,
        string memory,
        address,
        uint256,
        uint256,
        uint256
    )
{

    RentalHistory memory h =
        histories[index];

    return (
        h.assetId,
        h.assetName,
        h.renter,
        h.rentalFee,
        h.depositFee,
        h.timestamp
    );
}

function getMyBalance()
    public
    view
    returns(uint256)
{
    return balances[msg.sender];
}

}
