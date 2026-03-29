import React, { useState } from "react";
import axios from "axios";

function ApplyLeave() {

const [leave, setLeave] = useState({
employeeName:"",
leaveType:"",
fromDate:"",
toDate:"",
reason:""
})

const handleChange = (e) =>{
setLeave({
...leave,
[e.target.name]: e.target.value
})
}

const handleSubmit = async(e) =>{
e.preventDefault()

await axios.post("http://localhost:8080/api/leave/apply", leave)

alert("Leave Applied Successfully")

setLeave({
employeeName:"",
leaveType:"",
fromDate:"",
toDate:"",
reason:""
})
}

return(
<div>

<h2>Apply Leave</h2>

<form onSubmit={handleSubmit}>

<input
name="employeeName"
placeholder="Employee Name"
value={leave.employeeName}
onChange={handleChange}
/>

<br/>

<select
name="leaveType"
value={leave.leaveType}
onChange={handleChange}
>

<option>Leave Type</option>
<option>Sick Leave</option>
<option>Casual Leave</option>
<option>Annual Leave</option>

</select>

<br/>

<input
type="date"
name="fromDate"
value={leave.fromDate}
onChange={handleChange}
/>

<br/>

<input
type="date"
name="toDate"
value={leave.toDate}
onChange={handleChange}
/>

<br/>

<input
name="reason"
placeholder="Reason"
value={leave.reason}
onChange={handleChange}
/>

<br/>

<button type="submit">Apply</button>

</form>

</div>
)

}

export default ApplyLeave