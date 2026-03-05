# Mnemonic → Ethereum Keys (Node.js)

This project converts a 12-word BIP39 mnemonic into:

- Private Key
- Public Key
- Ethereum Address

Standards used:

- BIP39
- BIP32
- BIP44

Ethereum derivation path:

m/44'/60'/0'/0/0

## Install

npm install

## Run Demo

node example.js

## CLI Usage

node index.js "12 word mnemonic"

Example:

node index.js "test test test test test test test test test test test junk"

## Libraries

bip39  
bip32  
tiny-secp256k1  
ethereumjs-util
