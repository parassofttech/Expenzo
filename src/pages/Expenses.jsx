import { 
  useEffect, 
  useState 
} from "react";


import {
  Plus,
  Search,
  Trash2,
  Edit,
  X,
  WalletCards,
  TrendingDown
} from "lucide-react";


import axios from "axios";



const Expenses = () => {



  const categories = [

    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Health",
    "Education",
    "Other"

  ];






  const [expenses,setExpenses] = useState([]);

  const [loading,setLoading] = useState(false);

  const [search,setSearch] = useState("");

  const [filter,setFilter] = useState("All");


  const [open,setOpen] = useState(false);


  const [editId,setEditId] = useState(null);



  const [form,setForm] = useState({

    title:"",
    amount:"",
    category:"Food",
    date:""

  });




  const token = localStorage.getItem("token")
const isLoggedIn = !!token;


const config = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};








  const getExpenses = async()=>{
      if(!token)
  return

    try{


      setLoading(true);



      const res = await axios.get(

        "https://expenzo-api-qy16.onrender.com/api/expenses",config

      );



      setExpenses(

        res.data.reverse()

      );



    }
    catch(error){


      console.log(
        "Expense Fetch Error:",
        error
      );


    }
    finally{


      setLoading(false);


    }


  };









  useEffect(()=>{


    getExpenses();


  },[]);







  const handleChange = (e)=>{


    setForm({

      ...form,

      [e.target.name]:

      e.target.value

    });


  };












  const saveExpense = async(e)=>{


    e.preventDefault();



    if(
      !form.title ||
      !form.amount ||
      !form.date
    ){

      alert(
        "Please fill all fields"
      );

      return;

    }



    try{


      setLoading(true);



      if(editId){



        const res = await axios.put(


          `https://expenzo-api-qy16.onrender.com/api/expenses/${editId}`,

          form,config


        );



        setExpenses(

          expenses.map((item)=>

            item._id === editId

            ?

            res.data

            :

            item

          )

        );



      }


      else{



        const res = await axios.post(


          "https://expenzo-api-qy16.onrender.com/api/expenses",

          form,config


        );




        setExpenses([

          res.data,

          ...expenses

        ]);



      }





      closeModal();



    }
    catch(error){


      console.log(

        "Save Expense Error:",

        error

      );


    }
    finally{


      setLoading(false);


    }



  };













  const deleteExpense = async(id)=>{


    try{


      await axios.delete(


        `https://expenzo-api-qy16.onrender.com/api/expenses/${id}`,
        config


      );



      setExpenses(

        expenses.filter(

          item => item._id !== id

        )

      );


    }
    catch(error){


      console.log(error);


    }



  };













  const editExpense = (item)=>{


    setForm({


      title:item.title,

      amount:item.amount,

      category:item.category,

      date:item.date


    });



    setEditId(

      item._id

    );


    setOpen(true);


  };













  const closeModal = ()=>{


    setOpen(false);


    setEditId(null);



    setForm({

      title:"",
      amount:"",
      category:"Food",
      date:""

    });


  };













  const filteredExpenses =

  expenses.filter((item)=>{


    const searchMatch =

    item.title

    .toLowerCase()

    .includes(

      search.toLowerCase()

    );



    const categoryMatch =

    filter === "All"

    ||

    item.category === filter;



    return (

      searchMatch

      &&

      categoryMatch

    );


  });









  const totalExpense =

  filteredExpenses.reduce(

    (sum,item)=>

      sum +

      Number(item.amount),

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

            Expenses

          </h1>



          <p

            className="
            mt-2
            text-slate-500
            "

          >

            Track and manage your daily expenses.

          </p>


        </div>





        <button


          onClick={()=>setOpen(true)}


          className="
          flex
          items-center
          justify-center
          gap-2
          rounded-2xl
          bg-linear-to-r
          from-red-500
          to-orange-500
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

          Add Expense


        </button>




      </div>













      {/* TOTAL EXPENSE CARD */}



      <div

        className="
        mt-10
        rounded-3xl
        bg-linear-to-r
        from-red-500
        to-orange-500
        p-8
        text-white
        shadow-xl
        "

      >


        <div

          className="
          flex
          items-center
          justify-between
          "

        >


          <div>


            <p className="opacity-80">

              Total Expense

            </p>



            <h2

              className="
              mt-3
              text-5xl
              font-black
              "

            >

              ₹{totalExpense.toLocaleString()}

            </h2>


          </div>




          <TrendingDown size={55}/>



        </div>


      </div>













      {/* SEARCH + FILTER */}



      <div

        className="
        mt-8
        flex
        flex-col
        gap-4
        md:flex-row
        "

      >



        <div

          className="
          flex
          flex-1
          items-center
          gap-3
          rounded-2xl
          bg-white
          px-5
          shadow
          dark:bg-slate-900
          "

        >


          <Search className="dark:text-white"/>


          <input


            value={search}


            onChange={(e)=>
              setSearch(e.target.value)
            }


            placeholder="Search expense..."


            className="
            w-full
            bg-transparent
            py-4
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
          rounded-2xl
          bg-white
          px-5
          py-3
          shadow
          dark:bg-slate-900
          dark:text-white
          "

        >


          <option>

            All

          </option>


          {

            categories.map((cat)=>(


              <option key={cat}>

                {cat}

              </option>


            ))

          }


        </select>




      </div>













      {/* EXPENSE LIST */}



      <div

        className="
        mt-8
        space-y-5
        "

      >



      {

        loading ?


        (

          <p className="font-bold">

            Loading...

          </p>

        )

        :


        filteredExpenses.length === 0 ?


        (

          <div

            className="
            rounded-3xl
            bg-white
            p-8
            text-center
            dark:bg-slate-900
            "

          >

            <WalletCards
              className="mx-auto mb-3"
              size={40}
            />


            <p>

              No expenses found

            </p>


          </div>


        )



        :



        filteredExpenses.map((item)=>(



          <div


            key={item._id}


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

                {item.title}

              </h3>



              <p className="text-slate-500">

                {item.category}

                {" • "}

                {item.date}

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
                text-red-500
                "

              >

                -₹
                {Number(item.amount)
                .toLocaleString()}


              </h2>






              <button


                onClick={()=>
                  editExpense(item)
                }


                className="
                rounded-xl
                bg-indigo-100
                p-3
                text-indigo-600
                "

              >

                <Edit size={18}/>


              </button>






              <button


                onClick={()=>
                  deleteExpense(item._id)
                }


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

        open && (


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


            onSubmit={saveExpense}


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

                  "Update Expense"

                  :

                  "Add Expense"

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


                value={form.title}


                onChange={handleChange}


                placeholder="Expense title"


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


                value={form.amount}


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


                name="category"


                value={form.category}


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

                  categories.map(cat=>(


                    <option key={cat}>

                      {cat}

                    </option>


                  ))

                }



              </select>









              <input


                name="date"


                type="date"


                value={form.date}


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
                bg-red-500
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

                  "Update Expense"

                  :

                  "Save Expense"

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



export default Expenses;