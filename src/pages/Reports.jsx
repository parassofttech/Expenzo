import { useEffect, useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PieChart
} from "lucide-react";

import axios from "axios";


const Reports = () => {


  const [income,setIncome] = useState([]);

  const [expenses,setExpenses] = useState([]);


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
        "Income Fetch Error:",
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
        "Expense Fetch Error:",
        error
      );


    }


  };









  useEffect(()=>{


    const fetchData = async()=>{


      try{


        setLoading(true);


        await Promise.all([

          getIncome(),

          getExpenses()

        ]);


      }
      finally{

        setLoading(false);

      }


    };



    fetchData();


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









  const categoryData = {};



  expenses.forEach((item)=>{


    if(item.transactionType !== "subtract"){


      if(categoryData[item.category]){


        categoryData[item.category]

        +=

        Number(item.amount);



      }
      else{


        categoryData[item.category]

        =

        Number(item.amount);



      }


    }


  });




  const categories = Object.keys(
    categoryData
  );



  const categoryValues = Object.values(
    categoryData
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


      {/* Header */}

      <div>

        <h1
          className="
          text-4xl
          font-black
          dark:text-white
          "
        >
          Financial Reports
        </h1>


        <p
          className="
          mt-2
          text-slate-500
          "
        >
          Analyze your income, expenses and savings.
        </p>


      </div>









      {
        loading ?

        (

          <div className="mt-10 text-center">

            <h2 className="text-xl font-bold">

              Loading Reports...

            </h2>

          </div>

        )

        :


        (

        <>









        {/* Summary Cards */}


        <div
          className="
          mt-10
          grid
          gap-6
          md:grid-cols-3
          "
        >





          {/* Income */}


          <div
            className="
            rounded-3xl
            bg-linear-to-r
            from-emerald-500
            to-green-600
            p-6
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

              <h3 className="font-bold">
                Total Income
              </h3>


              <TrendingUp/>

            </div>



            <h2
              className="
              mt-5
              text-4xl
              font-black
              "
            >

              ₹{totalIncome}

            </h2>


          </div>









          {/* Expense */}


          <div
            className="
            rounded-3xl
            bg-linear-to-r
            from-red-500
            to-orange-600
            p-6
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

              <h3 className="font-bold">
                Total Expense
              </h3>


              <TrendingDown/>

            </div>




            <h2
              className="
              mt-5
              text-4xl
              font-black
              "
            >

              ₹{totalExpense}

            </h2>


          </div>









          {/* Balance */}


          <div
            className="
            rounded-3xl
            bg-linear-to-r
            from-indigo-600
            to-purple-600
            p-6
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

              <h3 className="font-bold">
                Balance
              </h3>


              <Wallet/>

            </div>




            <h2
              className="
              mt-5
              text-4xl
              font-black
              "
            >

              ₹{balance}

            </h2>


          </div>




        </div>













        {/* Category Report */}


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


          <div
            className="
            flex
            items-center
            gap-3
            "
          >

            <PieChart 
            className="dark:text-white"
            />

            <h2
              className="
              text-2xl
              font-black
              dark:text-white
              "
            >

              Expense Categories

            </h2>


          </div>







          <div className="mt-6 space-y-5">


          {
            categories.length === 0 ?


            (

              <p className="text-slate-500">

                No expense data available.

              </p>

            )


            :



            categories.map((item,index)=>{


              const value =

              categoryValues[index];



              const percent =

              (

                value /

                totalExpense

              )

              *

              100;



              return (


                <div
                  key={item}
                >


                  <div
                    className="
                    flex
                    justify-between
                    "
                  >

                    <span
                      className="
                      font-bold
                      dark:text-white
                      "
                    >

                      {item}

                    </span>



                    <span
                     className="dark:text-white">

                      ₹{value}

                    </span>


                  </div>





                  <div
                    className="
                    mt-2
                    h-3
                    rounded-full
                    bg-slate-200
                    dark:bg-slate-700
                    "
                  >

                    <div

                      style={{
                        width:`${percent}%`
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


              );


            })


          }


          </div>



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





          <div className="mt-5 space-y-4">


          {
            [

              ...income.map(item=>({

                ...item,

                type:"Income"

              })),

              ...expenses.map(item=>({

                ...item,

                type:"Expense"

              }))

            ]

            .slice(0,8)

            .map((item)=>{


              return (

                <div

                  key={item._id}

                  className="
                  flex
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


                    <p className="text-sm text-slate-500">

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

                      "text-red-500"
                    }
                    `}
                  >

                    ₹{item.amount}

                  </h3>



                </div>

              );


            })


          }


          </div>


        </div>






        </>

        )


      }



    </main>

  );

};


export default Reports;