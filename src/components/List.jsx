import { useDispatch, useSelector } from "react-redux"

import { deleteItem } from "./ExpenseSlice"
export default function List() {
const {dataArray}  = useSelector(store => store.expense)
const dispatch = useDispatch()
function handleDelete(id) {
    dispatch(deleteItem(id))
}
    return (
        <ul>
            {dataArray.map((data)=> 
            <li key={data.id}>
                <span>{data.category}</span>
                 <span>{data.input}</span>
                 <button onClick={()=> handleDelete(data.id)}>X</button>
            </li>
            )}
        </ul>
    )
}