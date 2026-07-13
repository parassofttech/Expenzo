import { useEffect, useState } from "react";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Target,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

import axios from "axios";

import { Link } from "react-router-dom";



const Dashboard = () => {



  const [income,setIncome] = useState([]);

  const [expenses,setExpenses] = useState([]);

  const [goals,setGoals] = useState([]);

  const [budgets,setBudgets] = useState([]);


  const [loading,setLoading] = useState(false);




const token = localStorage.getItem("token");

const config = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};




  const getIncome = async()=>{


     if(!token)
  return

    try{


      const res = await axios.get(

        "https://expenzo-api-qy16.onrender.com/api/income",config

      );


      setIncome(res.data);


    }
    catch(error){


      console.log(
        "Income Error:",
        error
      );


    }


  };










  const getExpenses = async()=>{


     if(!token)
  return

    try{


      const res = await axios.get(

        "https://expenzo-api-qy16.onrender.com/api/expenses",config

      );


      setExpenses(res.data);


    }
    catch(error){


      console.log(
        "Expense Error:",
        error
      );


    }


  };









  const getGoals = async()=>{


     if(!token)
  return

    try{


      const res = await axios.get(

        "https://expenzo-api-qy16.onrender.com/api/goals",config

      );


      setGoals(res.data);


    }
    catch(error){


      console.log(
        "Goals Error:",
        error
      );


    }


  };







  const getBudgets = async()=>{


     if(!token)
  return
    try{


      const res = await axios.get(

        "https://expenzo-api-qy16.onrender.com/api/budgets",config

      );


      setBudgets(res.data);


    }
    catch(error){


      console.log(
        "Budget Error:",
        error
      );


    }


  };









  useEffect(()=>{


    const loadDashboard = async()=>{


      try{


        setLoading(true);



        await Promise.all([

          getIncome(),

          getExpenses(),

          getGoals(),

          getBudgets()

        ]);



      }
      finally{


        setLoading(false);


      }


    };



    loadDashboard();


  },[]);











  const totalIncome =

  income.reduce(

    (sum,item)=>{


      return item.transactionType === "subtract"

      ?

      sum - Number(item.amount)

      :

      sum + Number(item.amount);



    },

    0

  );









  const totalExpense =

  expenses.reduce(

    (sum,item)=>{


      return item.transactionType === "subtract"

      ?

      sum - Number(item.amount)

      :

      sum + Number(item.amount);



    },

    0

  );









  const balance =

  totalIncome - totalExpense;







  const transactions = [

    ...income.map((item)=>({

      ...item,

      type:"Income"

    })),



    ...expenses.map((item)=>({

      ...item,

      type:"Expense"

    }))

  ]

  .sort(

    (a,b)=>

    new Date(b.createdAt)

    -

    new Date(a.createdAt)

  )

  .slice(0,5);









  const goalProgress = (goal)=>{


    if(!goal.targetAmount)

      return 0;



    return Math.min(

      (

        Number(goal.savedAmount)

        /

        Number(goal.targetAmount)

      )

      *

      100,

      100

    );


  };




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






      {/* Header */}


      <div>


        <h1

          className="
          text-4xl
          font-black
          dark:text-white
          "

        >

          Dashboard

        </h1>



        <p

          className="
          mt-2
          text-slate-500
          "

        >

          Manage your money smartly.

        </p>



      </div>









      {
        loading ?

        (

          <div className="mt-10 text-center">

            <h2 className="font-bold">

              Loading Dashboard...

            </h2>

          </div>

        )


        :

        (



        <>










        {/* Balance Card */}


        <div

          className="
          mt-10
          rounded-3xl
          bg-linear-to-r
          from-indigo-600
          to-purple-600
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

                Total Balance

              </p>



              <h2

                className="
                mt-3
                text-5xl
                font-black
                "

              >

                ₹{balance}

              </h2>



            </div>



            <Wallet size={55}/>


          </div>


        </div>













        {/* Summary Cards */}



        <div

          className="
          mt-8
          grid
          gap-6
          md:grid-cols-3
          "

        >






          {/* Income */}


          <div

            className="
            rounded-3xl
            bg-white
            p-6
            shadow-lg
            dark:bg-slate-900
            "

          >

            <div

              className="
              flex
              justify-between
              "

            >

              <h3 className="dark:text-white font-bold">

                Income

              </h3>


              <TrendingUp
                className="text-green-600"
              />


            </div>



            <h2

              className="
              mt-5
              text-3xl
              font-black
              text-green-600
              "

            >

              ₹{totalIncome}

            </h2>



          </div>









          {/* Expense */}


          <div

            className="
            rounded-3xl
            bg-white
            p-6
            shadow-lg
            dark:bg-slate-900
            "

          >


            <div

              className="
              flex
              justify-between
              "

            >

              <h3 className="font-bold dark:text-white">

                Expense

              </h3>


              <TrendingDown
                className="text-red-600"
              />


            </div>



            <h2

              className="
              mt-5
              text-3xl
              font-black
              text-red-600
              "

            >

              ₹{totalExpense}

            </h2>



          </div>









          {/* Goals */}


          <div

            className="
            rounded-3xl
            bg-white
            p-6
            shadow-lg
            dark:bg-slate-900
            "

          >


            <div

              className="
              flex
              justify-between
              "

            >

              <h3 className="font-bold dark:text-white">

                Goals

              </h3>


              <Target
                className="text-purple-600"
              />


            </div>




            <h2

              className="
              mt-5
              text-3xl
              font-black
              text-blue-600
              "

            >

              {goals.length}

            </h2>


            <p className="text-sm text-slate-500">

              Active Goals

            </p>



          </div>





        </div>













        {/* Quick Actions */}



        <div

          className="
          mt-10
          grid
          gap-5
          md:grid-cols-4
          "

        >



          <Link

            to="/income"

            className="
            rounded-2xl
            bg-green-500
            p-5
            font-bold
            text-white
            "

          >

            Add Income

          </Link>





          <Link

            to="/expenses"

            className="
            rounded-2xl
            bg-red-500
            p-5
            font-bold
            text-white
            "

          >

            Add Expense

          </Link>





          <Link

            to="/goals"

            className="
            rounded-2xl
            bg-purple-600
            p-5
            font-bold
            text-white
            "

          >

            Goals

          </Link>





          <Link

            to="/statistics"

            className="
            rounded-2xl
            bg-indigo-600
            p-5
            font-bold
            text-white
            "

          >

            Statistics

          </Link>




        </div>













        {/* Recent Transactions */}



        <div

          className="
          mt-10
          rounded-3xl
          bg-white
          p-8
          shadow-xl
          dark:bg-slate-900
          "

        >


          <h2

            className="
            text-2xl
            font-black
            dark:text-white
            "

          >

            Recent Transactions

          </h2>




          <div className="mt-6 space-y-4">



          {

            transactions.length === 0 ?


            (

              <p className="text-slate-500">

                No Transactions Found

              </p>

            )

            :



            transactions.map((item,index)=>(


              <div

                key={index}

                className="
                flex
                items-center
                justify-between
                rounded-2xl
                bg-slate-100
                p-4
                dark:bg-slate-800
                "

              >


                <div>


                  <h3

                    className="
                    font-bold
                    dark:text-white
                    "

                  >

                    {item.title}

                  </h3>



                  <p className="text-sm text-slate-400">

                    {item.type}

                  </p>


                </div>





                <h3

                  className={`
                  font-black

                  ${
                    item.type==="Income"

                    ?

                    "text-green-600"

                    :

                    "text-red-600"

                  }

                  `}

                >

                  {
                    item.type==="Income"
                    ?
                    "+"
                    :
                    "-"
                  }

                  ₹{item.amount}


                </h3>



              </div>


            ))

          }



          </div>



        </div>












        {/* Goals Progress */}



        <div

          className="
          mt-10
          rounded-3xl
          bg-white
          p-8
          shadow-xl
          dark:bg-slate-900
          "

        >


          <h2

            className="
            text-2xl
            font-black
            dark:text-white
            "

          >

            Goal Progress

          </h2>





          <div className="mt-6 space-y-5">


          {

            goals.slice(0,5).map((goal)=>(


              <div key={goal._id}>


                <div

                  className="
                  flex
                  justify-between
                  "

                >

                  <span className="font-bold dark:text-white">

                    {goal.title}

                  </span>


                  <span className="dark:text-slate-100">

                    {goalProgress(goal).toFixed(0)}%

                  </span>


                </div>



                <div

                  className="
                  mt-2
                  h-3
                  rounded-full
                  bg-slate-200
                  "

                >

                  <div

                    style={{
                      width:
                      `${goalProgress(goal)}%`
                    }}

                    className="
                    h-full
                    rounded-full
                    bg-purple-600
                    "

                  />


                </div>



              </div>


            ))

          }



          </div>



        </div>







        </>

        )

      }



    </main>

  );


};



export default Dashboard;