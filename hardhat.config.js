require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.24",
};


require("hardhat-gas-reporter");

module.exports = {
  solidity: "0.8.24",
  gasReporter: {
    enabled: true,
    currency: "USD",
    gasPrice: 20,
    coinmarketcap: null,  // don’t fetch prices
    showTimeSpent: true
  }
};
