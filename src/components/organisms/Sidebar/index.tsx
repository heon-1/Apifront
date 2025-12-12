import React from 'react';
import styles from './Sidebar.module.scss';
import { LayoutDashboard, Key, Users, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';
import { useWalletStore } from '@/store/wallet';

interface SidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
    const { disconnect } = useWalletStore();

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'keys', label: 'API Keys', icon: Key },
        { id: 'customers', label: 'Customers', icon: Users },
        { id: 'settings', label: 'Manage', icon: Settings },
    ];

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                Gemini Proxy
            </div>

            <nav className={styles.nav}>
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.id}
                            className={clsx(styles.navItem, activeTab === item.id && styles.active)}
                            onClick={() => onTabChange(item.id)}
                        >
                            <Icon size={20} />
                            <span>{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            <div className={styles.footer}>
                <button className={styles.logout} onClick={disconnect}>
                    <LogOut size={20} />
                    <span>Disconnect</span>
                </button>
            </div>
        </aside>
    );
};
