import React, {useEffect, useState} from "react"
import axios from "axios"

function MyLeaves(){

const [leaves,setLeaves] = useState([])
const [name,setName] = useState("")

const fetchLeaves = async()=>{
const res = await axios.get(`http://localhost:8080/api/leave/balance/${name}`)
console.log(res.data)
}

const getLeaves = async()=>{
const res = await axios.get("http://localhost:8080/api/leave/all")
setLeaves(res.data)
}

useEffect(()=>{
getLeaves()
},[])

return(

<div>

<h2>My Leaves</h2>

<input
placeholder="Enter Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<button onClick={fetchLeaves}>Check Balance</button>

<table border="1">

<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>From</th>
<th>To</th>
<th>Status</th>
</tr>
</thead>

<tbody>

{
leaves.map(l=>(
<tr key={l.id}>
<td>{l.employeeName}</td>
<td>{l.leaveType}</td>
<td>{l.fromDate}</td>
<td>{l.toDate}</td>
<td>{l.status}</td>
</tr>
))
}

</tbody>

</table>

</div>

)

}

export default MyLeaves