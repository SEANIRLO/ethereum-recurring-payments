const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("RecurringPayments PoC", function () {

  it("creates and executes a subscription", async function () {
    const [customer, payee] = await ethers.getSigners();

    // Deploy ERC20
    const Token = await ethers.getContractFactory("TestToken");
    const token = await Token.deploy();
    await token.waitForDeployment();

    // Deploy RecurringPayments PoC
    const Recurring = await ethers.getContractFactory("RecurringPayments");
    const rp = await Recurring.deploy();
    await rp.waitForDeployment();

    // Fund customer
    await token.transfer(customer.address, ethers.parseEther("100"));

    // Customer must approve allowance >= (subscriptionCost * 2)
    const subscriptionCost = ethers.parseEther("10");

    await token
      .connect(customer)
      .approve(await rp.getAddress(), subscriptionCost * 2n);

    // Create subscription
    await rp.connect(customer).createSubscription(
      payee.address,                  // _payee
      subscriptionCost,               // _subscriptionCost
      await token.getAddress(),       // _token
      "Netflix",                      // _name
      "Monthly streaming",            // _description
      30                              // _subscriptionPeriod (seconds)
    );

    // Simulate time passing (subscriptionPeriod)
    await ethers.provider.send("evm_increaseTime", [31]);
    await ethers.provider.send("evm_mine", []);

    // Execute payment as payee
    await rp.connect(payee).executePayment(customer.address);

    // Verify tokens transferred
    const bal = await token.balanceOf(payee.address);
    expect(bal).to.equal(subscriptionCost * 2n);
  });

});
