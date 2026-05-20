import {  useSelector } from "react-redux"


export default function Summary() {
   
    const { dataArray } = useSelector((store)=> store.expense)
    const income = dataArray.filter((data)=> data.type === "income").reduce((acc, crr)=> acc + crr.input, 0)
    const expense = dataArray.filter((data)=> data.type === "expense").reduce((acc, crr)=> acc + crr.input, 0)
    const balance = income - expense
    return (
        <div>
            <p>Balance: {balance}</p>
            <p>Expense: {expense}</p>
            <p>Income: {income}</p>
        </div>
    )
}