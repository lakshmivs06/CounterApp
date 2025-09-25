
import { configureStore } from "@reduxjs/toolkit";
import counterSclice from './counterSlice'

//define logic to create redux store

const counterStore = configureStore({
    
    reducer:{

        counterReducer:counterSclice
    }

})

export default counterStore