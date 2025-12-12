import React, { useState } from 'react';
import styles from './ChargeModal.module.scss';
import { Button } from '@/components/cells/Button';
import { X } from 'lucide-react';
import { useWalletStore } from '@/store/wallet';
import { SERVER_WALLET_ADDRESS } from '@/constants';
import api from '@/lib/api';

interface ChargeModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ChargeModal: React.FC<ChargeModalProps> = ({ isOpen, onClose }) => {
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);
    const { sendUSDC } = useWalletStore();

    if (!isOpen) return null;

    const handleCharge = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || isNaN(Number(amount))) return;

        setLoading(true);
        try {
            // 1. Send USDC
            const txHash = await sendUSDC(SERVER_WALLET_ADDRESS, amount);
            alert(`Transaction Sent! Hash: ${txHash}`);

            // 2. Notify Backend
            await api.post('/user/charge', { txHash });

            alert('Charge Successful!');
            onClose();
        } catch (error: any) {
            console.error(error);
            alert('Charge Failed: ' + (error.message || 'Unknown Error'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h2>Charge Credits</h2>
                    <button onClick={onClose} className={styles.closeBtn}>
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleCharge} className={styles.form}>
                    <div className={styles.field}>
                        <label htmlFor="amount">Amount (USDC)</label>
                        <input
                            id="amount"
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="10.00"
                            min="1"
                            step="0.01"
                            autoFocus
                        />
                        <p className={styles.hint}>1 USDC = 1 Credit</p>
                    </div>

                    <div className={styles.actions}>
                        <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary" disabled={loading}>
                            {loading ? 'Processing...' : 'Deposit USDC'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
