async function main() {

    const Rental=
        await ethers.getContractFactory(
            "Rental"
        );

    const contract =
        await Rental.deploy();

    await contract.waitForDeployment();

    console.log(
        "Contract deployed to:",
        await contract.getAddress()
    );
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});