import { useState } from "react"
import { useDispatch} from "react-redux"
import {setData} from "./ExpenseSlice"

export default function Form() {
    const [type, setType] = useState("income")
    const [category, setCategory] = useState("")
    const [input, setInput] = useState("")
    const dispatch =  useDispatch()

function handleSubmit (e) {
    e.preventDefault()
    if(!type || !category || !input) return
    const newData = {
        id: crypto.randomUUID(),
        type,
        category,
        input:Number(input),
    }
    dispatch(setData(newData))
    setCategory("")
    setType("income")
    setInput("")
}

    return (
    <form onSubmit={handleSubmit}>
        <select value={type} onChange={(e)=> setType(e.target.value)}>
            <option value="income">Income</option>
             <option value="expense">Expense</option>
        </select>
       {type==="income" ?
    <select value={category} onChange={e=> setCategory(e.target.value)}>
            <option value="">Select Category</option>
            <option value="salary">salary</option>
             <option value="propertyRent">rent</option>
              <option value="business">business</option>
               <option value="freelance">freelance</option>
        </select>
       :
        <select value={category} onChange={e=> setCategory(e.target.value)}>
            <option value="">Select Category</option>
            <option value="food">food</option>
             <option value="grocery">grocery</option>
              <option value="rent">rent</option>
               <option value="bills">bills</option>
        </select>
       }
        <input placeholder="2999" type="number" value={input} onChange={(e)=> setInput(e.target.value)}  required/>
      <button type="submit">Add</button>
    </form>)
} 