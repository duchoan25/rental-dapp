require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.20",

  networks: {
    ganache: {
      url: "http://127.0.0.1:7545",

      accounts: [
        "0xc7076dc4ffa50b0a7403c6329502fbdbfa0d9b7873320a16606dce135e589f80"
      ]
    }
  }
};