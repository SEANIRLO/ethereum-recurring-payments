const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying with:", deployer.address);

  const RecurringPayments = await hre.ethers.getContractFactory("RecurringPayments");
  const tokenAddress = "0x0000000000000000000000000000000000000000"; // replace with real ERC20
  const contract = await RecurringPayments.deploy(tokenAddress);

  await contract.waitForDeployment();

  console.log("RecurringPayments deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
