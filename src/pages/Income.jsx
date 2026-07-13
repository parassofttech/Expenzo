import { 
  useEffect,
  useState
} from "react";


import {
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  TrendingUp
} from "lucide-react";


import axios from "axios";



const Income =()=>{


const incomeSources=[

"Salary",
"Business",
"Freelancing",
"Investment",
"Rental",
"Gift",
"Other"

];




const [incomes,setIncomes]=useState([]);

const [loading,setLoading]=useState(false);

const [search,setSearch]=useState("");

const [filter,setFilter]=useState("All");


const [showModal,setShowModal]=useState(false);


const [editId,setEditId]=useState(null);



const [formData,setFormData]=useState({

title:"",
amount:"",
source:"Salary",
date:""

});



const token = localStorage.getItem("token")
const isLoggedIn = !!token;


const config = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};






const fetchIncome=async()=>{

 if(!token)
  return
try{


setLoading(true);



const res =
await axios.get(

"https://expenzo-api-qy16.onrender.com/api/income",config

);



setIncomes(res.data.reverse());



}
catch(error){

console.log(
"Income Fetch Error",
error
);


}
finally{

setLoading(false);

}


};





useEffect(()=>{

fetchIncome();

},[isLoggedIn,token]);











const handleChange=(e)=>{


setFormData({

...formData,

[e.target.name]:
e.target.value


});


};










const handleSubmit=async(e)=>{


e.preventDefault();

if(!token){
 return alert("Please to login first")
}
if(
!formData.title ||
!formData.amount ||
!formData.date
){

alert(
"Fill all fields"
);

return;

}



try{


setLoading(true);



if(editId){

if(!token){
 return alert("Please to login first")
}
const res =
await axios.put(

`https://expenzo-api-qy16.onrender.com/api/income/${editId}`,

formData,
{
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

);



setIncomes(

incomes.map(item=>

item._id===editId

?

res.data

:

item

)

);



}

else{

if(!token){
 return alert("Please to login first")
}
const res =
await axios.post(

"https://expenzo-api-qy16.onrender.com/api/income",

formData,
config

);



setIncomes([

res.data,

...incomes

]);



}




closeModal();



}
catch(error){

console.log(
"Save Income Error",
error
);


}
finally{


setLoading(false);


}


};











const deleteIncome=async(id)=>{


try{


await axios.delete(

`https://expenzo-api-qy16.onrender.com/api/income/${id}`,
config

);



setIncomes(

incomes.filter(

item=>item._id!==id

)

);



}
catch(error){

console.log(error);

}


};









const editIncome=(item)=>{


setEditId(item._id);



setFormData({

title:item.title,

amount:item.amount,

source:item.source,

date:item.date

});



setShowModal(true);


};










const closeModal=()=>{


setShowModal(false);

setEditId(null);



setFormData({

title:"",
amount:"",
source:"Salary",
date:""

});


};








const filteredIncome=

incomes.filter(item=>{


const searchMatch=

item.title

.toLowerCase()

.includes(

search.toLowerCase()

);



const sourceMatch=

filter==="All"

||

item.source===filter;



return (

searchMatch

&&

sourceMatch

);


});






const totalIncome =

filteredIncome.reduce(

(sum,item)=>

sum + Number(item.amount),

0

);
return (

<main

className="
min-h-screen
bg-slate-50
px-6
py-8
dark:bg-slate-950
"

>


{/* HEADER */}


<div

className="
flex
flex-col
gap-5
md:flex-row
md:items-center
md:justify-between
"

>


<div>

<h1

className="
text-4xl
font-black
dark:text-white
"

>

Income

</h1>


<p className="mt-2 text-slate-500">

Manage your income sources easily.

</p>


</div>




<button

onClick={()=>setShowModal(true)}

className="
flex
items-center
justify-center
gap-2
rounded-2xl
bg-linear-to-r
from-emerald-500
to-green-600
px-6
py-3
font-bold
text-white
shadow-lg
transition
hover:scale-105
"

>

<Plus size={20}/>

Add Income


</button>



</div>









{/* TOTAL INCOME CARD */}


<div

className="
mt-10
rounded-3xl
bg-linear-to-r
from-emerald-500
to-green-600
p-8
text-white
shadow-xl
"

>


<div className="flex items-center justify-between">


<div>


<p className="uppercase text-sm opacity-80">

Total Income

</p>


<h2

className="
mt-3
text-5xl
font-black
"

>

₹{totalIncome.toLocaleString()}

</h2>


</div>



<TrendingUp size={55}/>



</div>


</div>









{/* SEARCH FILTER */}



<div

className="
mt-8
flex
flex-col
gap-4
rounded-3xl
bg-white
p-5
shadow
md:flex-row
dark:bg-slate-900
"

>


<div

className="
flex
flex-1
items-center
gap-3
rounded-xl
bg-slate-100
px-4
dark:bg-slate-800
"

>


<Search size={20}
className="dark:text-white"
/>


<input


value={search}


onChange={(e)=>
setSearch(e.target.value)
}


placeholder="Search income..."


className="
w-full
bg-transparent
py-3
outline-none
dark:text-white
"


/>


</div>







<select


value={filter}


onChange={(e)=>
setFilter(e.target.value)
}


className="
rounded-xl
bg-slate-100
px-5
py-3
dark:bg-slate-800
dark:text-white
"

>


<option>

All

</option>



{

incomeSources.map(item=>(


<option key={item}>

{item}

</option>


))

}



</select>



</div>









{/* INCOME LIST */}



<div

className="
mt-8
space-y-5
"

>


{

loading ?


(

<p className="text-center">

Loading...

</p>

)



:


filteredIncome.length===0 ?


(


<div

className="
rounded-3xl
bg-white
p-10
text-center
dark:bg-slate-900
"

>


<h3

className="
text-xl
font-bold
dark:text-white
"

>

No Income Found

</h3>


<p className="mt-2 text-slate-500">

Add your first income.

</p>


</div>


)



:


filteredIncome.map((income)=>(


<div


key={income._id}


className="
flex
flex-col
gap-5
rounded-3xl
bg-white
p-6
shadow-lg
md:flex-row
md:items-center
md:justify-between
dark:bg-slate-900
"


>



<div>


<h3

className="
text-xl
font-black
dark:text-white
"

>

{income.title}

</h3>


<p className="text-slate-500">

{income.source}

{" • "}

{income.date}

</p>


</div>






<div

className="
flex
items-center
gap-4
"

>


<h2

className="
text-2xl
font-black
text-green-600
"

>

+₹{Number(income.amount).toLocaleString()}

</h2>





<button


onClick={()=>editIncome(income)}


className="
rounded-xl
bg-blue-100
p-3
text-blue-600
"

>

<Edit size={18}/>


</button>







<button


onClick={()=>deleteIncome(income._id || income.id)}


className="
rounded-xl
bg-red-100
p-3
text-red-600
"

>

<Trash2 size={18}/>


</button>



</div>




</div>


))


}



</div>









{/* MODAL */}



{

showModal && (



<div

className="
fixed
inset-0
z-50
flex
items-center
justify-center
bg-black/60
px-5
"

>


<form


onSubmit={handleSubmit}


className="
w-full
max-w-lg
rounded-3xl
bg-white
p-8
shadow-2xl
dark:bg-slate-900
"

>



<div

className="
flex
items-center
justify-between
"

>


<h2

className="
text-2xl
font-black
dark:text-white
"

>


{

editId

?

"Update Income"

:

"Add Income"


}


</h2>




<button


type="button"


onClick={closeModal}


>

<X className="dark:text-white"/>


</button>



</div>








<div className="mt-6 space-y-4">





<input


name="title"


value={formData.title}


onChange={handleChange}


placeholder="Income Title"


className="
w-full
rounded-xl
border
px-4
py-3
dark:bg-slate-800
dark:text-white
"


/>






<input


name="amount"


type="number"


value={formData.amount}


onChange={handleChange}


placeholder="Amount"


className="
w-full
rounded-xl
border
px-4
py-3
dark:bg-slate-800
dark:text-white
"


/>








<select


name="source"


value={formData.source}


onChange={handleChange}


className="
w-full
rounded-xl
border
px-4
py-3
dark:bg-slate-800
dark:text-white
"

>


{

incomeSources.map(item=>(


<option key={item}>

{item}

</option>


))

}



</select>








<input


name="date"


type="date"


value={formData.date}


onChange={handleChange}


className="
w-full
rounded-xl
border
px-4
py-3
dark:bg-slate-800
dark:text-white
"


/>








<button


disabled={loading}


className="
w-full
rounded-xl
bg-linear-to-r
from-emerald-500
to-green-600
py-3
font-bold
text-white
"

>


{

loading

?

"Saving..."

:

editId

?

"Update Income"

:

"Save Income"


}


</button>




</div>




</form>


</div>



)


}





</main>


);


};



export default Income;