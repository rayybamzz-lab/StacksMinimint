/**
 * Application constants and configuration.
 * 
 * Defines contract addresses, network settings, mint fees, and
 * function names used throughout the StacksMinimint frontend.
 * 
 * @module constants
 */
import {
  DEFAULT_NETWORK,
  FUNCTIONS as SDK_FUNCTIONS,
  MINT_FEE as SDK_MINT_FEE,
  STACKS_NETWORK_CONFIG as SDK_STACKS_NETWORK_CONFIG,
} from 'stacksminimint-sdk';

const MAINNET_DEPLOYER = 'SP5K2RHMSBH4PAP4PGX77MCVNK1ZEED07CWX9TJT';

// Stacks address validation pattern (SP or ST prefix, followed by alphanumeric)
const STACKS_ADDRESS_PATTERN = /^[ST][0-9A-Za-z]{37,39}$/;

/**
 * Validates a Stacks address format.
 * @param {string} address - The address to validate.
 * @returns {boolean} True if the address is valid.
 */
function isValidStacksAddress(address) {
  return typeof address === 'string' && STACKS_ADDRESS_PATTERN.test(address.trim());
}

const envNetwork = import.meta.env?.VITE_STX_NETWORK;
const envMintFee = Number.parseInt(import.meta.env?.VITE_MINT_FEE ?? '', 10);

// Validate network environment variable
if (envNetwork && envNetwork !== 'mainnet' && envNetwork !== 'testnet') {
  console.warn(
    `Invalid VITE_STX_NETWORK value "${envNetwork}". Expected "mainnet" or "testnet". Using default: ${DEFAULT_NETWORK}`
  );
}

export const NETWORK = envNetwork === 'mainnet' || envNetwork === 'testnet'
  ? envNetwork
  : DEFAULT_NETWORK; // 'mainnet' or 'testnet'

// Validate and set contract addresses with fallback to defaults
const envContractAddress = import.meta.env?.VITE_CONTRACT_ADDRESS;
const envHubContractAddress = import.meta.env?.VITE_HUB_CONTRACT_ADDRESS;

if (envContractAddress && !isValidStacksAddress(envContractAddress)) {
  console.warn(
    `Invalid VITE_CONTRACT_ADDRESS value "${envContractAddress}". Expected a valid Stacks address. Using default: ${MAINNET_DEPLOYER}`
  );
}

if (envHubContractAddress && !isValidStacksAddress(envHubContractAddress)) {
  console.warn(
    `Invalid VITE_HUB_CONTRACT_ADDRESS value "${envHubContractAddress}". Expected a valid Stacks address. Using default: ${MAINNET_DEPLOYER}`
  );
}

// Default to the deployed v-i28 contracts and allow env overrides.
export const CONTRACT_ADDRESS = isValidStacksAddress(envContractAddress)
  ? envContractAddress.trim()
  : MAINNET_DEPLOYER;

export const CONTRACT_NAME = import.meta.env?.VITE_CONTRACT_NAME || 'minimint-core-v-i28';

export const HUB_CONTRACT_ADDRESS = isValidStacksAddress(envHubContractAddress)
  ? envHubContractAddress.trim()
  : MAINNET_DEPLOYER;

export const HUB_CONTRACT_NAME = import.meta.env?.VITE_HUB_CONTRACT_NAME || 'minimint-hub-v-i28';

// Validate mint fee
if (import.meta.env?.VITE_MINT_FEE !== undefined && !Number.isFinite(envMintFee)) {
  console.warn(
    `Invalid VITE_MINT_FEE value "${import.meta.env?.VITE_MINT_FEE}". Expected a number. Using SDK default.`
  );
}

export const MINT_FEE = Number.isFinite(envMintFee) ? envMintFee : SDK_MINT_FEE; // micro-STX

export const FUNCTIONS = SDK_FUNCTIONS;
export const STACKS_NETWORK_CONFIG = SDK_STACKS_NETWORK_CONFIG;
export const MAX_SUPPLY = 10000;
