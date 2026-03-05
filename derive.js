const bip39 = require("bip39");
const ecc = require("tiny-secp256k1");
const { BIP32Factory } = require("bip32");
const ethUtil = require("ethereumjs-util");

const bip32 = BIP32Factory(ecc);

const ETH_DERIVATION_PATH = "m/44'/60'/0'/0/0";

function deriveFromMnemonic(mnemonic) {
  if (!bip39.validateMnemonic(mnemonic)) {
    throw new Error("Invalid mnemonic phrase");
  }

  // Convert mnemonic -> seed
  const seed = bip39.mnemonicToSeedSync(mnemonic);

  // Create root node
  const root = bip32.fromSeed(seed);

  // Derive Ethereum path
  const child = root.derivePath(ETH_DERIVATION_PATH);

  const privateKey = Buffer.from(child.privateKey);

  // Generate public key
  const publicKey = ethUtil.privateToPublic(privateKey);

  // Generate address
  const addressBuffer = ethUtil.publicToAddress(publicKey);

  const address = ethUtil.toChecksumAddress(
    "0x" + addressBuffer.toString("hex"),
  );

  return {
    privateKey: "0x" + privateKey.toString("hex"),
    publicKey: "0x" + publicKey.toString("hex"),
    address,
  };
}

module.exports = { deriveFromMnemonic };
