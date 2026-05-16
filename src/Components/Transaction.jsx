import { useContext } from "react"
import { Globalcontext } from "../Context/GlobalState"

const Transaction = ({transaction}) => {
    const {deletetransaction  } = useContext(Globalcontext)

    const sign = transaction.amount < 0 ? '-' : '+'
  return (
    <li className={transaction.amount < 0 ? "minus" : "plus"}>
            {transaction.text} <span>{sign}${Math.abs(transaction.amount)}</span>
            <button onClick={() => deletetransaction(transaction.id)} className="delete-btn">x</button>
    </li>
  )
}

export default Transaction
