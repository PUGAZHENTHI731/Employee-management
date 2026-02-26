import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {

useEffect(()=>{
get_all_data();
},[]);


// DARK MODE
const [dark,setdark]=useState(false);


// SEARCH
const [search,setsearch]=useState("");


// EDIT MODE
const [sumit,setsumit]=useState(false);


// FORM DATA
const [data,setdata]=useState({

name:"",
email:"",
position:"",
age:""

});


const [alldata,setalldata]=useState([]);



const reset_data=()=>{

setdata({

name:"",
email:"",
position:"",
age:""

});

setsumit(false);

};



const handleChange=(e)=>{

setdata({

...data,

[e.target.name]:e.target.value

});

};



// CREATE
const create_data=async()=>{

await axios.post(

"http://localhost:5000/api/v1/employee",

data

);

get_all_data();

reset_data();

};




// GET ALL
const get_all_data=async()=>{

const res=await axios.get(

"http://localhost:5000/api/v1/employee"

);

setalldata(res.data.data);

};




// GET SINGLE
const get_single_data=async(id)=>{

setsumit(true);

const res=await axios.get(

`http://localhost:5000/api/v1/employee/${id}`

);

setdata(res.data.data);

};




// UPDATE
const update_data=async(id)=>{

await axios.put(

`http://localhost:5000/api/v1/employee/${id}`,

data

);

reset_data();

get_all_data();

};




// DELETE
const delete_data=async(id)=>{

if(window.confirm("Delete Employee?")){

await axios.delete(

`http://localhost:5000/api/v1/employee/${id}`

);

get_all_data();

}

};



// SEARCH FILTER
const filtered=

alldata.filter((item)=>

item.name.toLowerCase()

.includes(search.toLowerCase())

);



return(

<div className={dark?"app dark":"app"}>



{/* HEADER */}

<div className="header">

<h1>👨‍💼 Employee Manager</h1>

<button

className="darkbtn"

onClick={()=>setdark(!dark)}

>

🌙

</button>

</div>



{/* SEARCH */}

<div className="searchBox">

<input

placeholder="🔍 Search employee..."

value={search}

onChange={(e)=>setsearch(e.target.value)}

/>

</div>





{/* FORM */}

<div className="formCard">


<h2>

{sumit?

"✏ Edit Employee"

:

"➕ Add Employee"

}

</h2>



<div className="grid">


<input

name="name"

placeholder="👤 Name"

value={data.name}

onChange={handleChange}

/>



<input

name="email"

placeholder="📧 Email"

value={data.email}

onChange={handleChange}

/>



<input

name="position"

placeholder="💼 Position"

value={data.position}

onChange={handleChange}

/>



<input

name="age"

placeholder="🎂 Age"

value={data.age}

onChange={handleChange}

/>


</div>



<button

className="saveBtn"

onClick={

sumit

?

()=>update_data(data._id)

:

create_data

}

>

{sumit?

"Update Employee"

:

"Save Employee"

}

</button>


</div>





{/* EMPLOYEE CARDS */}



<div className="cards">


{filtered.map((item)=>(


<div

className="empCard"

key={item._id}

>


<div className="avatar">

{item.name.charAt(0)}

</div>


<h3>

{item.name}

</h3>


<p>

📧 {item.email}

</p>


<p>

💼 {item.position}

</p>


<p>

🎂 {item.age}

</p>



<div className="btns">


<button

className="edit"

onClick={()=>

get_single_data(item._id)

}

>

✏ Edit

</button>



<button

className="delete"

onClick={()=>

delete_data(item._id)

}

>

🗑 Delete

</button>


</div>


</div>


))}


</div>


</div>

)


}

export default App;