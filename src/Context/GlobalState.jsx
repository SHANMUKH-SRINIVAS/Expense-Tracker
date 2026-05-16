
// initial state

import { createContext, useReducer } from "react"
import AppReducer from './AppReducer'

const initialState = {
    transactions : [
                { id: 1, text: 'Flower', amount: -20 },
                { id: 2, text: 'Salary', amount: 300 },
                { id: 3, text: 'Book', amount: -10 },
                { id: 4, text: 'Camera', amount: 150 }
                  ] 
    
}

// Create context
// eslint-disable-next-line react-refresh/only-export-components
export const Globalcontext = createContext(initialState);

export const GlobalProvider = ({children}) => {
    const [state , dispatch] = useReducer(AppReducer , initialState);
    const deletetransaction = (id) => {
        dispatch({
          type:"DELETE_TRANSACTION",
          payload:id
        })
    }
    const addTransaction =(transaction) => {
          dispatch({
            type:"ADD_TRANSACTION",
            payload : transaction
          })
    }

    return(
        <Globalcontext.Provider value={
            {transactions : state.transactions,
            deletetransaction,
            addTransaction
            }
            }>
          {children}
        </Globalcontext.Provider>
    );
}