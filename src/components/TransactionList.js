import React, { useContext } from 'react';
import { Transaction } from './Transaction'; 
import { GlobalContext } from './context/GlobalState'; 
import { AnimatePresence, motion } from 'framer-motion';

const TransactionList = () => {
    const { transactions } = useContext(GlobalContext);

    return (
        <>
            <h3>History</h3>
            <AnimatePresence mode="wait">
                {transactions.length === 0 ? (
                    <motion.div
                        key="empty"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.25 }}
                        className="empty-state"
                    >
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="empty-state-svg">
                            {/* Wallet contour */}
                            <path d="M21 18c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V6c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v2" stroke="var(--text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
                            {/* Wallet Flap */}
                            <path d="M21 8.5V13.5C21 14.88 19.88 16 18.5 16H13C11.34 16 10 14.66 10 13V9C10 7.34 11.34 6 13 6H18.5C19.88 6 21 7.12 21 8.5Z" fill="rgba(82, 148, 226, 0.15)" stroke="var(--accent-color)" strokeWidth="1.5" />
                            {/* Lock/Button */}
                            <circle cx="15" cy="11" r="1.5" fill="var(--color-plus)" />
                            {/* Floating coin or budget details */}
                            <path d="M12 2.5C12 2.5 12.5 4 14 4" stroke="var(--text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
                            <path d="M9 3C9 3 8.5 4.5 7 4.5" stroke="var(--text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        <p className="empty-state-text">No transactions recorded yet. Start budgeting!</p>
                    </motion.div>
                ) : (
                    <motion.ul 
                        key="list-container"
                        id="list" 
                        className="list"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <AnimatePresence initial={false}>
                            {transactions.map(transaction => (
                                <Transaction key={transaction.id} transaction={transaction} />
                            ))}
                        </AnimatePresence>
                    </motion.ul>
                )}
            </AnimatePresence>
        </>
    );
}

export default TransactionList;
