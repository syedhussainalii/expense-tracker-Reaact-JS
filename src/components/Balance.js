import React,{useContext} from 'react'
import { GlobalContext } from './context/GlobalState';


const Balance = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map(transaction => transaction.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0);
  
  const formattedTotal = total < 0 
    ? `-$${Math.abs(total).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` 
    : `$${total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const totalClass = total < 0 ? 'minus' : 'plus';

  return (
    <>
      <h4>Your Balance</h4>
      <h1 className={totalClass}>{formattedTotal}</h1>
    </>
  )
}

export default Balance;
