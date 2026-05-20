import { configureStore } from "@reduxjs/toolkit";
import expenseReducer from "./components/ExpenseSlice"
const store = configureStore({
    reducer: {
        expense: expenseReducer,
    }
})

export default store