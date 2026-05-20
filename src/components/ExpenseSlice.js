import { createSlice } from "@reduxjs/toolkit";


const initialState = {
   dataArray: [],
   
}

const expenseSlice = createSlice({
    name:"expense",
    initialState,
    reducers : {
        setData(state,action) {
           state.dataArray.push(action.payload)
        },
        
        deleteItem(state,action) {
            state.dataArray = state.dataArray.filter((data)=> data.id !== action.payload)
        },

    }

})

export const  { setData, deleteItem} = expenseSlice.actions
export default expenseSlice.reducer

// 