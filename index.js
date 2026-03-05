const { deriveFromMnemonic } = require("./derive");

const mnemonic = process.argv.slice(2).join(" ");

if (!mnemonic) {
  console.log("Usage:");
  console.log('node index.js "12 word mnemonic here"');
  process.exit(1);
}

try {
  const wallet = deriveFromMnemonic(mnemonic);

  console.log("\nDerived Ethereum Wallet\n");

  console.log("Private Key:");
  console.log(wallet.privateKey);

  console.log("\nPublic Key:");
  console.log(wallet.publicKey);

  console.log("\nAddress:");
  console.log(wallet.address);
} catch (err) {
  console.error(err.message);
}
