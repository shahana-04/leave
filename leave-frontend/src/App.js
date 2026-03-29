import ApplyLeave from "./components/ApplyLeave"
import MyLeaves from "./components/MyLeaves"
import AdminPanel from "./components/AdminPanel"
import LeaveBalance from "./components/LeaveBalance"

function App(){

return(

<div>

<h1>Leave Management System</h1>

<ApplyLeave/>

<hr/>

<MyLeaves/>

<hr/>

<AdminPanel/>

<hr/>

<LeaveBalance/>

</div>

)

}

export default App