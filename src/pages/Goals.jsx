import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  X
} from "lucide-react";

import axios from "axios";


const Goals = () => {


  const [goals,setGoals] = useState([]);

  const [loading,setLoading] = useState(false);

  const [saving,setSaving] = useState(false);


  const [search,setSearch] = useState("");



  const [showModal,setShowModal] = useState(false);


  const [editId,setEditId] = useState(null);




  const [formData,setFormData] = useState({

    title:"",
    description:"",
    targetAmount:"",
    savedAmount:"",
    deadline:""

  });



  const token = localStorage.getItem("token");

const config = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};






  const getGoals = async()=>{

    if(!token)
  return
    try{


      setLoading(true);


      const res = await axios.get(

        "https://expenzo-api-qy16.onrender.com/api/goals",config

      );


      setGoals(res.data);



    }
    catch(error){

      console.log(
        "Get Goals Error:",
        error
      );


    }
    finally{

      setLoading(false);

    }


  };





  useEffect(()=>{


    getGoals();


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

          `https://expenzo-api-qy16.onrender.com/api/goals/${editId}`,

          formData,config

        );



        setGoals((prev)=>

          prev.map((item)=>

            item._id === editId

            ? res.data

            : item

          )

        );



      }
      else{


        const res = await axios.post(

          "https://expenzo-api-qy16.onrender.com/api/goals",

          formData,config

        );



        setGoals((prev)=>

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

        "Save Goal Error:",

        error

      );


    }
    finally{

      setSaving(false);

    }


  };









  const deleteGoal = async(id)=>{


    try{


      await axios.delete(

        `https://expenzo-api-qy16.onrender.com/api/goals/${id}`,config

      );



      setGoals((prev)=>

        prev.filter(

          item=>item._id !== id

        )

      );



    }
    catch(error){


      console.log(

        "Delete Goal Error:",

        error

      );


    }


  };



  const editGoal = (goal)=>{


    setEditId(goal._id);



    setFormData({

      title:goal.title,

      description:goal.description,

      targetAmount:goal.targetAmount,

      savedAmount:goal.savedAmount,

      deadline:goal.deadline

    });



    setShowModal(true);


  };









  


  const closeModal = ()=>{


    setShowModal(false);


    setEditId(null);



    setFormData({

      title:"",
      description:"",
      targetAmount:"",
      savedAmount:"",
      deadline:""

    });


  };








  const filteredGoals = goals.filter((item)=>{


    return item.title

      .toLowerCase()

      .includes(

        search.toLowerCase()

      );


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
            Goals
          </h1>


          <p className="mt-2 text-slate-500">
            Track your financial goals and savings.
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
          from-purple-600
          to-pink-500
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

          Add Goal

        </button>


      </div>









      {/* Search */}


      <div
        className="
        mt-8
        flex
        items-center
        gap-3
        rounded-3xl
        bg-white
        p-5
        shadow
        dark:bg-slate-900
        "
      >

        <Search size={20}
        className="dark:text-white"/>


        <input

          value={search}

          onChange={(e)=>
            setSearch(e.target.value)
          }

          placeholder="Search goal..."

          className="
          w-full
          bg-transparent
          outline-none
          dark:text-white
          "

        />


      </div>









      {/* Goal Cards */}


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


        <p>
          Loading...
        </p>



        :



        filteredGoals.map((goal)=>{


          const percentage =

          Math.min(

            (
              Number(goal.savedAmount)
              /
              Number(goal.targetAmount)
            )

            *

            100,

            100

          );



          const remaining =

          Number(goal.targetAmount)

          -

          Number(goal.savedAmount);





          return (

            <div

              key={goal._id}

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


                <h2
                  className="
                  text-xl
                  font-black
                  dark:text-white
                  "
                >

                  {goal.title}

                </h2>



                <div className="flex gap-2">


                  <button

                    onClick={()=>
                      editGoal(goal)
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
                      deleteGoal(goal._id)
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







              <p
                className="
                mt-3
                text-sm
                text-slate-500
                "
              >

                {goal.description}

              </p>









              {/* Progress */}


              <div className="mt-6">


                <div
                  className="
                  flex
                  justify-between
                  text-sm
                  "
                >

                  <span
                  className="dark:text-slate-300  ">
                    Saved
                  </span>


                  <b 
                  className="dark:text-slate-200">

                    ₹{goal.savedAmount}

                    /

                    ₹{goal.targetAmount}

                  </b>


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
                    from-purple-600
                    to-pink-500
                    "

                  />


                </div>



                <p
                  className="
                  mt-3
                  text-sm
                  text-slate-500
                  "
                >

                  {percentage.toFixed(0)}% Completed

                </p>


              </div>








              <div className="mt-5">


                <p className="text-sm text-slate-500">
                  Remaining
                </p>


                <h3
                  className="
                  text-2xl
                  font-black
                  text-green-600
                  "
                >

                  ₹{remaining}

                </h3>


              </div>





              <p className="mt-4 text-sm text-slate-500">

                Deadline: {goal.deadline}

              </p>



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
                  "Update Goal"
                  :
                  "Add Goal"
                }

              </h2>


              <button onClick={closeModal}>

                <X className="dark:text-white"/>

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

                placeholder="Goal Title"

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





              <textarea

                name="description"

                value={formData.description}

                onChange={handleChange}

                placeholder="Description"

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

                name="targetAmount"

                type="number"

                value={formData.targetAmount}

                onChange={handleChange}

                placeholder="Target Amount"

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

                name="savedAmount"

                type="number"

                value={formData.savedAmount}

                onChange={handleChange}

                placeholder="Saved Amount"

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

                name="deadline"

                type="date"

                value={formData.deadline}

                onChange={handleChange}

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
                from-purple-600
                to-pink-500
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
                  "Update Goal"
                  :
                  "Save Goal"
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


export default Goals;