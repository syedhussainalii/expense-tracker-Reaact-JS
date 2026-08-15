import React,{useContext} from 'react'
import { GlobalContext } from './context/GlobalState';


const IncomeExpenses = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map(transaction => transaction.amount);

  const incomeVal = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => (acc += item), 0);

  const expenseVal = Math.abs(
    amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0)
  );

  const formattedIncome = `$${incomeVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const formattedExpense = `$${expenseVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="inc-exp-container">
      <div>
        <h4>Income</h4>
        <p className="money plus">{formattedIncome}</p>
      </div>
      <div>
        <h4>Expense</h4>
        <p className="money minus">{formattedExpense}</p>
      </div>
    </div>
  )
}

export default IncomeExpenses;