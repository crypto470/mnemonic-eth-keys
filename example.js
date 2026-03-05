const { deriveFromMnemonic } = require("./derive");

const mnemonic = "test test test test test test test test test test test junk";

const wallet = deriveFromMnemonic(mnemonic);

console.log("Mnemonic:");
console.log(mnemonic);

console.log("\nPrivate Key:");
console.log(wallet.privateKey);

console.log("\nPublic Key:");
console.log(wallet.publicKey);

console.log("\nAddress:");
console.log(wallet.address);
