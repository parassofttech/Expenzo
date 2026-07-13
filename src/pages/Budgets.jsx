import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  X
} from "lucide-react";


import axios from "axios";


const Budgets = () => {


  const categories = [
    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Health",
    "Entertainment",
    "Other"
  ];



  const [budgets,setBudgets] = useState([]);

  const [loading,setLoading] = useState(false);

  const [saving,setSaving] = useState(false);


  const [search,setSearch] = useState("");

  const [filter,setFilter] = useState("All");



  const [showModal,setShowModal] = useState(false);


  const [editId,setEditId] = useState(null);



  const [formData,setFormData] = useState({

    title:"",
    category:"Food",
    amount:"",
    spent:"",
    month:""

  });





const token = localStorage.getItem("token");

const config = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};





  const getBudgets = async()=>{
    
     if(!token)
  return

    try{


      setLoading(true);


      const res = await axios.get(
        "https://expenzo-api-qy16.onrender.com/api/budgets",config
      );


      setBudgets(res.data);


    }
    catch(error){

      console.log(
        "Budget Fetch Error:",
        error
      );

    }
    finally{

      setLoading(false);

    }


  };




  useEffect(()=>{

    getBudgets();

  },[]);









 


  const handleChange = (e)=>{


    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value

    });


  };










  const handleSubmit = async(e)=>{


    e.preventDefault();


    try{


      setSaving(true);



      if(editId){



        const res = await axios.put(

          `https://expenzo-api-qy16.onrender.com/api/budgets/${editId}`,

          formData,config

        );



        setBudgets((prev)=>

          prev.map((item)=>

            item._id === editId

            ? res.data

            : item

          )

        );



      }
      else{


        const res = await axios.post(

          "https://expenzo-api-qy16.onrender.com/api/budgets",

          formData ,config

        );



        setBudgets((prev)=>

          [

            res.data,

            ...prev

          ]

        );


      }



      closeModal();



    }
    catch(error){

      console.log(
        "Save Budget Error:",
        error
      );


    }
    finally{

      setSaving(false);

    }


  };










  const deleteBudget = async(id)=>{


    try{


      await axios.delete(

        `https://expenzo-api-qy16.onrender.com/api/budgets/${id}`,config

      );


      setBudgets((prev)=>

        prev.filter(

          item=>item._id !== id

        )

      );


    }
    catch(error){

      console.log(
        "Delete Error:",
        error
      );

    }


  };









  const editBudget = (budget)=>{


    setEditId(
      budget._id
    );


    setFormData({

      title:budget.title,

      category:budget.category,

      amount:budget.amount,

      spent:budget.spent,

      month:budget.month

    });


    setShowModal(true);


  };






  const closeModal = ()=>{


    setShowModal(false);


    setEditId(null);


    setFormData({

      title:"",
      category:"Food",
      amount:"",
      spent:"",
      month:""

    });


  };







  const filteredBudgets = budgets.filter((item)=>{


    const searchMatch =

    item.title
    .toLowerCase()
    .includes(
      search.toLowerCase()
    );



    const categoryMatch =

    filter==="All"

    ||

    item.category === filter;



    return searchMatch && categoryMatch;


  });



  return (

    <main
      className="
      min-h-screen
      bg-slate-50
      dark:bg-slate-950
      px-6
      py-8
      "
    >



      {/* Header */}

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
            Budgets
          </h1>


          <p className="mt-2 text-slate-500">
            Manage your monthly spending limits.
          </p>

        </div>



        <button

          onClick={()=>setShowModal(true)}

          className="
          flex
          items-center
          gap-2
          rounded-2xl
          bg-linear-to-r
          from-indigo-600
          to-cyan-500
          px-6
          py-3
          font-bold
          text-white
          shadow-lg
          hover:scale-105
          transition
          "

        >

          <Plus size={20}/>

          Add Budget

        </button>


      </div>







      {/* Search Filter */}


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

            placeholder="Search budget..."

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
            categories.map((item)=>(

              <option key={item}>
                {item}
              </option>

            ))
          }


        </select>


      </div>









      {/* Budget Cards */}


      <div
        className="
        mt-8
        grid
        gap-6
        md:grid-cols-2
        lg:grid-cols-3
        "
      >


      {
        loading ?


        <p className="text-slate-500">
          Loading...
        </p>



        :



        filteredBudgets.map((budget)=>{


          const percentage =

          Math.min(

            (Number(budget.spent) /
            Number(budget.amount))
            * 100,

            100

          );



          const remaining =

          Number(budget.amount)
          -
          Number(budget.spent);




          return (

            <div

              key={budget._id}

              className="
              rounded-3xl
              bg-white
              p-6
              shadow-xl
              dark:bg-slate-900
              "

            >



              <div
                className="
                flex
                justify-between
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

                    {budget.title}

                  </h3>


                  <p className="text-sm text-slate-500">

                    {budget.category} • {budget.month}

                  </p>


                </div>


                <div
                  className="
                  flex
                  gap-2
                  "
                >

                  <button

                    onClick={()=>
                      editBudget(budget)
                    }

                    className="
                    rounded-xl
                    bg-indigo-100
                    p-2
                    text-indigo-600
                    "
                  >

                    <Edit size={17}/>

                  </button>



                  <button

                    onClick={()=>
                      deleteBudget(budget._id)
                    }

                    className="
                    rounded-xl
                    bg-red-100
                    p-2
                    text-red-600
                    "

                  >

                    <Trash2 size={17}/>

                  </button>


                </div>


              </div>








              <div className="mt-6">


                <div
                  className="
                  flex
                  justify-between
                  text-sm
                  "
                >

                  <span className="text-slate-500">
                    Spent
                  </span>


                  <span className="font-bold dark:text-white">

                    ₹{budget.spent}

                    /
                    
                    ₹{budget.amount}

                  </span>


                </div>





                <div
                  className="
                  mt-3
                  h-3
                  rounded-full
                  bg-slate-200
                  dark:bg-slate-700
                  "
                >

                  <div

                    style={{
                      width:`${percentage}%`
                    }}

                    className="
                    h-full
                    rounded-full
                    bg-linear-to-r
                    from-indigo-500
                    to-cyan-500
                    "

                  />


                </div>



              </div>








              <div className="mt-5">


                <p className="text-sm text-slate-500">
                  Remaining
                </p>


                <h2
                  className={`
                  text-2xl
                  font-black
                  ${
                    remaining < 0
                    ? "text-red-500"
                    : "text-green-600"
                  }
                  `}
                >

                  ₹{remaining}

                </h2>


              </div>



            </div>

          );


        })

      }


      </div>









      {/* Modal */}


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


          <div
            className="
            w-full
            max-w-lg
            rounded-3xl
            bg-white
            p-8
            dark:bg-slate-900
            "
          >


            <div
              className="
              flex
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
                  "Update Budget"
                  :
                  "Add Budget"
                }

              </h2>



              <button
                onClick={closeModal}
              >

                <X className="dark:text-white"
                />

              </button>


            </div>







            <form

              onSubmit={handleSubmit}

              className="
              mt-6
              space-y-4
              "

            >


              <input

                name="title"

                value={formData.title}

                onChange={handleChange}

                placeholder="Budget Title"

                required

                className="
                w-full
                rounded-xl
                border
                p-3
                dark:bg-slate-800
                dark:text-white
                "

              />




              <input

                name="amount"

                type="number"

                value={formData.amount}

                onChange={handleChange}

                placeholder="Budget Amount"

                required

                className="
                w-full
                rounded-xl
                border
                p-3
                dark:bg-slate-800
                dark:text-white
                "

              />





              <input

                name="spent"

                type="number"

                value={formData.spent}

                onChange={handleChange}

                placeholder="Spent Amount"

                className="
                w-full
                rounded-xl
                border
                p-3
                dark:bg-slate-800
                dark:text-white
                "

              />






              <select

                name="category"

                value={formData.category}

                onChange={handleChange}

                className="
                w-full
                rounded-xl
                border
                p-3
                dark:bg-slate-800
                dark:text-white
                "

              >

                {
                  categories.map((item)=>(

                    <option key={item}>
                      {item}
                    </option>

                  ))
                }


              </select>






              <input

                name="month"

                value={formData.month}

                onChange={handleChange}

                placeholder="Month (July)"

                required

                className="
                w-full
                rounded-xl
                border
                p-3
                dark:bg-slate-800
                dark:text-white
                "

              />






              <button

                disabled={saving}

                className="
                w-full
                rounded-xl
                bg-linear-to-r
                from-indigo-600
                to-cyan-500
                py-3
                font-bold
                text-white
                "

              >

                {
                  saving
                  ?
                  "Saving..."
                  :
                  editId
                  ?
                  "Update Budget"
                  :
                  "Save Budget"
                }


              </button>


            </form>


          </div>


        </div>


        )
      }



    </main>

  );

};


export default Budgets;