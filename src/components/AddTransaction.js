import React, { useState, useContext } from 'react';
import { GlobalContext } from './context/GlobalState';

const CATEGORIES = [
  { value: '', label: 'Select a category…', emoji: '' },
  // ── Income ──────────────────────────────────────
  { value: 'Salary',        label: 'Salary',        emoji: '💼', group: 'Income' },
  { value: 'Freelance',     label: 'Freelance',     emoji: '🖥️',  group: 'Income' },
  { value: 'Investment',    label: 'Investment',    emoji: '📈', group: 'Income' },
  { value: 'Rental Income', label: 'Rental Income', emoji: '🏠', group: 'Income' },
  { value: 'Bonus',         label: 'Bonus',         emoji: '🎁', group: 'Income' },
  { value: 'Gift Received', label: 'Gift Received', emoji: '💝', group: 'Income' },
  { value: 'Other Income',  label: 'Other Income',  emoji: '💰', group: 'Income' },
  // ── Expense ─────────────────────────────────────
  { value: 'Rent / Mortgage', label: 'Rent / Mortgage', emoji: '🏡', group: 'Expense' },
  { value: 'Groceries',      label: 'Groceries',        emoji: '🛒', group: 'Expense' },
  { value: 'Dining Out',     label: 'Dining Out',        emoji: '🍽️', group: 'Expense' },
  { value: 'Transportation', label: 'Transportation',    emoji: '🚗', group: 'Expense' },
  { value: 'Utilities',      label: 'Utilities',         emoji: '⚡', group: 'Expense' },
  { value: 'Healthcare',     label: 'Healthcare',        emoji: '🏥', group: 'Expense' },
  { value: 'Insurance',      label: 'Insurance',         emoji: '🛡️', group: 'Expense' },
  { value: 'Entertainment',  label: 'Entertainment',     emoji: '🎬', group: 'Expense' },
  { value: 'Shopping',       label: 'Shopping',          emoji: '🛍️', group: 'Expense' },
  { value: 'Travel',         label: 'Travel',            emoji: '✈️', group: 'Expense' },
  { value: 'Education',      label: 'Education',         emoji: '📚', group: 'Expense' },
  { value: 'Subscriptions',  label: 'Subscriptions',     emoji: '📱', group: 'Expense' },
  { value: 'Personal Care',  label: 'Personal Care',     emoji: '🧴', group: 'Expense' },
  { value: 'Fitness',        label: 'Fitness',           emoji: '🏋️', group: 'Expense' },
  { value: 'Gifts Given',    label: 'Gifts Given',       emoji: '🎀', group: 'Expense' },
  { value: 'Taxes',          label: 'Taxes',             emoji: '📝', group: 'Expense' },
  { value: 'Other Expense',  label: 'Other Expense',     emoji: '📌', group: 'Expense' },
];

const AddTransaction = () => {
  const [text, setText] = useState('');
  const [amountInput, setAmountInput] = useState('');

  const { addTransaction } = useContext(GlobalContext);

  const formatCurrency = (value) => {
    const cleanValue = value.toString().replace(/[^0-9.-]/g, '');
    const num = parseFloat(cleanValue);
    if (isNaN(num)) return '';
    const formatted = Math.abs(num).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return num < 0 ? `-$${formatted}` : `$${formatted}`;
  };

  const parseNumeric = (value) => {
    const cleanValue = value.toString().replace(/[^0-9.-]/g, '');
    const parsed = parseFloat(cleanValue);
    return isNaN(parsed) ? 0 : parsed;
  };

  const handleFocus = () => {
    const numericVal = parseNumeric(amountInput);
    setAmountInput(numericVal === 0 ? '' : numericVal.toString());
  };

  const handleBlur = () => {
    setAmountInput(formatCurrency(amountInput));
  };

  const onSubmit = e => {
    e.preventDefault();

    const parsedAmount = parseNumeric(amountInput);
    if (text.trim() === '') {
      alert('Please select a category');
      return;
    }
    if (parsedAmount === 0) {
      alert('Please enter a non-zero amount');
      return;
    }

    const newTransaction = {
      id: Math.floor(Math.random() * 1000000),
      text,
      amount: parsedAmount
    };

    addTransaction(newTransaction);
    setText('');
    setAmountInput('');
  };

  const selectedCategory = CATEGORIES.find(c => c.value === text);

  return (
    <>
      <h3>Add new transaction</h3>
      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label htmlFor="category">Category</label>
          <div className="select-wrapper">
            {selectedCategory && selectedCategory.emoji && (
              <span className="select-emoji" aria-hidden="true">
                {selectedCategory.emoji}
              </span>
            )}
            <select
              id="category"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className={`category-select${text ? ' has-value' : ''}`}
            >
              {['', 'Income', 'Expense'].map(group => {
                const items = CATEGORIES.filter(c => (c.group ?? '') === group);
                if (group === '') {
                  return items.map(c => (
                    <option key={c.value} value={c.value} disabled={!c.value}>
                      {c.label}
                    </option>
                  ));
                }
                return (
                  <optgroup key={group} label={`── ${group} ──`}>
                    {items.map(c => (
                      <option key={c.value} value={c.value}>
                        {c.emoji}  {c.label}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
            <span className="select-arrow" aria-hidden="true">▾</span>
          </div>
        </div>
        <div className="form-control">
          <label htmlFor="amount">
            Amount <br />
            (negative - expense, positive - income)
          </label>
          <input 
            type="text" 
            value={amountInput} 
            onChange={(e) => setAmountInput(e.target.value)} 
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="Enter amount..." 
          />
        </div>
        <button className="btn">Add transaction</button>
      </form>
    </>
  );
};

export default AddTransaction;
