
import Header from './Components/Header'
import Balance from './Components/Balance'
import './App.css'
import IncomeExpenses from './Components/IncomeExpenses'
import TransactionList from './Components/TransactionList'
import AddNewTransaction from './Components/AddNewTransaction'
import {GlobalProvider} from './Context/GlobalState'

const App = () => {
  return (
    <GlobalProvider>
      <Header/>
      <div className='container'>
        <Balance/>
        <IncomeExpenses/>
        <TransactionList/>
        <AddNewTransaction/>
      </div>
      
    </GlobalProvider>
  )
}

export default App
