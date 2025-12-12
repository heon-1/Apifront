import { create } from 'zustand';
import { ethers } from 'ethers';

interface WalletState {
    address: string | null;
    isConnected: boolean;
    connect: () => Promise<void>;
    disconnect: () => void;
    sendUSDC: (to: string, amount: string) => Promise<string>;
}

declare global {
    interface Window {
        ethereum?: any;
    }
}

export const useWalletStore = create<WalletState>((set) => ({
    address: null,
    isConnected: false,
    connect: async () => {
        if (typeof window.ethereum !== 'undefined') {
            try {
                const provider = new ethers.BrowserProvider(window.ethereum);
                const accounts = await provider.send("eth_requestAccounts", []);
                if (accounts.length > 0) {
                    set({ address: accounts[0], isConnected: true });
                }
            } catch (error) {
                console.error("Connection failed", error);
            }
        } else {
            alert("Please install Metamask!");
        }
    },
    disconnect: () => set({ address: null, isConnected: false }),
    sendUSDC: async (to: string, amount: string) => {
        if (typeof window.ethereum === 'undefined') throw new Error("No Wallet");

        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();

        const USDC_ABI = [
            "function transfer(address to, uint256 amount) returns (bool)"
        ];
        const USDC_ADDRESS = '0x036CbD53842c5426634e7929541eC2318f3dCF7e'; // Base Sepolia

        const contract = new ethers.Contract(USDC_ADDRESS, USDC_ABI, signer);
        const parsedAmount = ethers.parseUnits(amount, 6); // USDC has 6 decimals

        const tx = await contract.transfer(to, parsedAmount);
        return tx.hash;
    }
}));
