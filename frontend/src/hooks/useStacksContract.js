/**
 * useStacksContract hook for interacting with the StacksMinimint smart contract.
 * 
 * Provides contract read operations (total supply, mint fee) and write
 * operations (mint NFT). Handles wallet connection requirements and
 * post-condition validation for secure transactions.
 * 
 * @module useStacksContract
 */
import { useState, useCallback, useEffect } from 'react';
import { openContractCall } from '@stacks/connect';
import { STACKS_MAINNET, STACKS_TESTNET } from '@stacks/network';
import {
  fetchCallReadOnlyFunction,
  cvToValue,
  stringAsciiCV,
  PostConditionMode,
  Pc
} from '@stacks/transactions';
import {
  CONTRACT_ADDRESS,
  CONTRACT_NAME,
  FUNCTIONS,
  MINT_FEE,
  MAX_SUPPLY,
  NETWORK
} from '../constants';
import { userSession } from './useStacksWallet';
import { validateTokenURI } from '../utils/collection';

const parseUint = (value) => {
  if (typeof value === 'bigint') {
    return Number(value);
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  if (typeof value === 'string' && /^\d+$/.test(value)) {
    return Number(value);
  }
  return 0;
};

export function useStacksContract(address) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [contractInfo, setContractInfo] = useState({
    totalSupply: 0,
    maxSupply: MAX_SUPPLY,
    mintFee: MINT_FEE
  });
  const stacksNetwork = NETWORK === 'mainnet' ? STACKS_MAINNET : STACKS_TESTNET;

  const fetchContractInfo = useCallback(async () => {
    try {
      const response = await fetchCallReadOnlyFunction({
        contractAddress: CONTRACT_ADDRESS,
        contractName: CONTRACT_NAME,
        functionName: FUNCTIONS.GET_LAST_ID,
        functionArgs: [],
        network: stacksNetwork,
        senderAddress: address || CONTRACT_ADDRESS,
      });

      const lastTokenId = cvToValue(response?.value || response);
      const totalSupply = parseUint(lastTokenId);

      setContractInfo(prev => ({
        ...prev,
        totalSupply,
      }));
    } catch (fetchError) {
      console.warn('[Contract] Failed to fetch supply:', fetchError);
    }
  }, [address, stacksNetwork]);

  useEffect(() => {
    fetchContractInfo();
    const timer = setInterval(fetchContractInfo, 30000); // Polling every 30s
    return () => clearInterval(timer);
  }, [fetchContractInfo]);

  const validateRequest = useCallback((tokenURI) => {
    if (!userSession.isUserSignedIn()) return 'Please connect your wallet';
    if (!address) return 'Wallet address is unavailable';
    const validation = validateTokenURI(tokenURI);
    if (!validation.isValid) return validation.helper;
    return null;
  }, [address]);

  const mint = useCallback(async (tokenURI) => {
    const validationError = validateRequest(tokenURI);
    if (validationError) {
      setError(validationError);
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const normalizedTokenURI = String(tokenURI).trim();
      const postCondition = Pc.principal(address).willSendEq(MINT_FEE);

      return new Promise((resolve) => {
        openContractCall({
          contractAddress: CONTRACT_ADDRESS,
          contractName: CONTRACT_NAME,
          functionName: FUNCTIONS.MINT,
          functionArgs: [stringAsciiCV(normalizedTokenURI)],
          postConditions: [postCondition],
          postConditionMode: PostConditionMode.Deny,
          network: stacksNetwork,
          onFinish: (data) => {
            setIsLoading(false);
            fetchContractInfo();
            resolve({
              txId: data.txId,
              tokenId: data?.tokenId ?? null,
              timestamp: Math.floor(Date.now() / 1000)
            });
          },
          onCancel: () => {
            setIsLoading(false);
            setError('Transaction cancelled');
            resolve(null);
          }
        });
      });
    } catch (err) {
      setError(err.message || 'Minting failed');
      setIsLoading(false);
      return null;
    }
  }, [address, fetchContractInfo, stacksNetwork, validateRequest]);

  return {
    mint,
    isLoading,
    error,
    clearError: () => setError(null),
    contractInfo,
    refetch: fetchContractInfo
  };
}
