import { useContext } from 'react'
import {Globalcontext} from '../Context/GlobalState'
const IncomeExpenses = () => {
    const {transactions} = useContext(Globalcontext)
    const amounts = transactions.map((transaction) => transaction.amount)
    const income = amounts.filter((t) => t > 0).reduce((acc,val) => acc+val,0).toFixed(2)
    const expense = (amounts.filter((t) => t < 0).reduce((acc,val) => acc + val , 0) * -1).toFixed(2)

  return (
    <div className="inc-exp-container">
      <div>
        <h4>Income</h4>
        <p id='money-plus' className='money plus'>+${income}</p>
      </div>

      <div>
        <h4>Expenses</h4>
        <p id="money-minus" className='money minus'>-${expense}</p>
      </div>
    </div>
  )
}

export default IncomeExpenses
