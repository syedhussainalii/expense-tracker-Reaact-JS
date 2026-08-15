import React, { useContext } from 'react';
import { GlobalContext } from './context/GlobalState';
import { motion } from 'framer-motion';

export const Transaction = ({ transaction }) => {
    const { deleteTransaction } = useContext(GlobalContext);

    const sign = transaction.amount < 0 ? '-' : '+';
    const transactionClass = transaction.amount < 0 ? 'minus' : 'plus';
    const formattedAmount = `${sign}$${Math.abs(transaction.amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    return (
        <motion.li 
            className={transactionClass}
            layout
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{
                type: 'spring',
                stiffness: 500,
                damping: 40,
                opacity: { duration: 0.2 }
            }}
        > 
            {transaction.text} <span className={`amount ${transactionClass}`}>{formattedAmount}</span>
            <button onClick={() => deleteTransaction(transaction.id)} className="delete-btn">x</button>
        </motion.li>
    );
}

export default Transaction;
