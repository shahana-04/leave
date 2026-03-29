import React,{useState} from "react"
import axios from "axios"

function LeaveBalance(){

const [name,setName] = useState("")
const [balance,setBalance] = useState(null)

const check = async()=>{
const res = await axios.get(`http://localhost:8080/api/leave/balance/${name}`)
setBalance(res.data)
}

return(

<div>

<h2>Leave Balance</h2>

<input
placeholder="Employee Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<button onClick={check}>Check</button>

{
balance && (

<div>

<p>Total : {balance.total}</p>
<p>Used : {balance.used}</p>
<p>Remaining : {balance.remaining}</p>

</div>

)

}

</div>

)

}

export default LeaveBalance