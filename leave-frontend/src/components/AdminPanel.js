import React, {useEffect,useState} from "react"
import axios from "axios"

function AdminPanel(){

const [leaves,setLeaves] = useState([])

const fetchPending = async()=>{
const res = await axios.get("http://localhost:8080/api/leave/pending")
setLeaves(res.data)
}

useEffect(()=>{
fetchPending()
},[])

const approve = async(id)=>{
await axios.put(`http://localhost:8080/api/leave/approve/${id}`)
fetchPending()
}

const reject = async(id)=>{
await axios.put(`http://localhost:8080/api/leave/reject/${id}`)
fetchPending()
}

return(

<div>

<h2>Admin Panel</h2>

<table border="1">

<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>From</th>
<th>To</th>
<th>Action</th>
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

<td>

<button onClick={()=>approve(l.id)}>
Approve
</button>

<button onClick={()=>reject(l.id)}>
Reject
</button>

</td>

</tr>
))
}

</tbody>

</table>

</div>

)

}

export default AdminPanel