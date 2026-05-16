import { useContext, useState } from "react"
import { Globalcontext } from "../Context/GlobalState"


const AddNewTransaction = () => {
    const [text,setText] = useState('')
    const [amount,setAmount] = useState(0)
    const {addTransaction} = useContext(Globalcontext)

    const handleSubmit = (e) => {
     
        e.preventDefault();

       const newTransaction  = {
        id:Math.floor(Math.random() * 1000000),
        text,
        amount : +amount
       }

       addTransaction(newTransaction)
    }
  return (
    <>
      <h3>Add New Transaction</h3>
      <form onSubmit={handleSubmit}>
          <div className='form-control'>
             <label htmlFor="text">Text</label>
             <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder='Enter data'/>
          </div>

          <div className='form-control'>
             <label htmlFor="amount">Amount <br /> (Negative - Expense , Positive - Income)</label>
             <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder='Enter Amount'/>
          </div>
          <button type="submit" className='btn'>Add transaction</button>
      </form>
    </>
  )
}

export default AddNewTransaction
