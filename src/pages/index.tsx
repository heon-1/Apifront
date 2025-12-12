import Head from 'next/head';
import { useWalletStore } from '@/store/wallet';
import { Button } from '@/components/cells/Button';
import { Sidebar } from '@/components/organisms/Sidebar';
import { KeyTable } from '@/components/organisms/KeyTable';
import { CreateKeyModal } from '@/components/organisms/CreateKeyModal';
import { ChargeModal } from '@/components/organisms/ChargeModal';
import { useEffect, useState } from 'react';

// Mock Data
const MOCK_KEYS = [
    { id: '1', name: 'MacBook Pro', key: 'sk-....a1b2', usage: 1500, limit: 10000, status: 'active' as const },
    { id: '2', name: 'Production Server', key: 'sk-....c3d4', usage: 8500, limit: 50000, status: 'active' as const },
    { id: '3', name: 'Test Key', key: 'sk-....e5f6', usage: 0, limit: 1000, status: 'inactive' as const },
];

export default function Home() {
    const { connect, isConnected } = useWalletStore();
    const [mounted, setMounted] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isChargeModalOpen, setIsChargeModalOpen] = useState(false);
    const [keys, setKeys] = useState(MOCK_KEYS);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleCreateKey = (name: string) => {
        const newKey = {
            id: Math.random().toString(),
            name,
            key: `sk-....${Math.random().toString(36).substring(7)}`,
            usage: 0,
            limit: 10000,
            status: 'active' as const
        };
        setKeys([...keys, newKey]);
    };

    const handleDeleteKey = (id: string) => {
        if (confirm('Are you sure you want to delete this key?')) {
            setKeys(keys.filter(k => k.id !== id));
        }
    };

    if (!mounted) return null;

    if (isConnected) {
        return (
            <>
                <Head>
                    <title>Gemini Proxy | Dashboard</title>
                </Head>
                <div className="flex min-h-screen bg-background text-foreground">
                    <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
                    <main className="flex-1 ml-[260px] p-8">
                        <header className="mb-8 flex justify-between items-end">
                            <div>
                                <h1 className="text-3xl font-bold font-mono text-accent capitalize">{activeTab}</h1>
                                <p className="text-accent-muted font-mono mt-2">Manage your API keys and view usage.</p>
                            </div>
                            <div className="flex gap-4">
                                {activeTab === 'dashboard' && (
                                    <Button variant="outline" onClick={() => setIsChargeModalOpen(true)}>
                                        + Charge Credits
                                    </Button>
                                )}
                                {activeTab === 'keys' && (
                                    <Button onClick={() => setIsModalOpen(true)}>
                                        + Create New Key
                                    </Button>
                                )}
                            </div>
                        </header>

                        {/* Content Area */}
                        {activeTab === 'dashboard' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {/* Placeholder Cards */}
                                <div className="bg-surface p-6 rounded-lg border border-white/5">
                                    <h3 className="text-accent-muted font-mono text-sm mb-2">Total Revenue</h3>
                                    <p className="text-4xl font-bold text-accent font-mono">$12,450</p>
                                </div>
                                <div className="bg-surface p-6 rounded-lg border border-white/5">
                                    <h3 className="text-accent-muted font-mono text-sm mb-2">Active Keys</h3>
                                    <p className="text-4xl font-bold text-accent font-mono">{keys.length}</p>
                                </div>
                                <div className="bg-surface p-6 rounded-lg border border-white/5">
                                    <h3 className="text-accent-muted font-mono text-sm mb-2">Total Usage</h3>
                                    <p className="text-4xl font-bold text-accent font-mono">1.2M <span className="text-sm text-accent-muted">Tokens</span></p>
                                </div>
                            </div>
                        )}

                        {activeTab === 'keys' && (
                            <KeyTable keys={keys} onDelete={handleDeleteKey} />
                        )}
                    </main>
                </div>

                <CreateKeyModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onCreate={handleCreateKey}
                />

                <ChargeModal
                    isOpen={isChargeModalOpen}
                    onClose={() => setIsChargeModalOpen(false)}
                />
            </>
        );
    }

    return (
        <>
            <Head>
                <title>Gemini Proxy | Login</title>
            </Head>
            <main className="min-h-screen p-8 flex flex-col items-center justify-center bg-background text-foreground">
                <h1 className="text-4xl font-bold mb-4 text-accent font-mono">Gemini Proxy</h1>
                <div className="flex flex-col items-center gap-4">
                    <p className="text-accent-muted mb-4 font-mono">Connect your wallet to get started.</p>
                    <Button variant="outline" onClick={connect}>
                        Connect Wallet
                    </Button>
                </div>
            </main>
        </>
    );
}
