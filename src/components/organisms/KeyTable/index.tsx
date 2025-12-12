import React from 'react';
import styles from './KeyTable.module.scss';
import { Trash2, Copy } from 'lucide-react';
import { Button } from '@/components/cells/Button';

interface ApiKey {
    id: string;
    name: string;
    key: string; // Masked
    usage: number;
    limit: number;
    status: 'active' | 'inactive';
}

interface KeyTableProps {
    keys: ApiKey[];
    onDelete: (id: string) => void;
}

export const KeyTable: React.FC<KeyTableProps> = ({ keys, onDelete }) => {
    return (
        <div className={styles.container}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Key</th>
                        <th>Usage</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {keys.map((key) => (
                        <tr key={key.id}>
                            <td className={styles.name}>{key.name}</td>
                            <td className={styles.key}>
                                <code>{key.key}</code>
                                <button className={styles.iconBtn} title="Copy">
                                    <Copy size={14} />
                                </button>
                            </td>
                            <td>{key.usage} / {key.limit}</td>
                            <td>
                                <span className={`${styles.status} ${styles[key.status]}`}>
                                    {key.status}
                                </span>
                            </td>
                            <td>
                                <button
                                    className={`${styles.iconBtn} ${styles.danger}`}
                                    onClick={() => onDelete(key.id)}
                                    title="Delete"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
