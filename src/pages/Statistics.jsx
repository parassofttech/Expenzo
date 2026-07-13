import { useEffect, useState } from "react";
import axios from "axios";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  PieChart,
  BarChart3,
} from "lucide-react";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const Statistics = () => {

  const [income, setIncome] = useState([]);
  const [expenses, setExpenses] = useState([]);

  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

const config = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};

 

  const fetchData = async () => {
     if(!token)
  return
    try {

      setLoading(true);

      const incomeRes = await axios.get(
        "https://expenzo-api-qy16.onrender.com/api/income",config
      );

      const expenseRes = await axios.get(
        "https://expenzo-api-qy16.onrender.com/api/expenses",config
      );

      setIncome(incomeRes.data);
      setExpenses(expenseRes.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    fetchData();

  }, []);

  

  const totalIncome = income.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const totalExpense = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const totalBalance = totalIncome - totalExpense;

  const totalSaving = totalBalance;

 

  const categoryMap = {};

  expenses.forEach((item) => {

    if (!categoryMap[item.category]) {

      categoryMap[item.category] = 0;

    }

    categoryMap[item.category] += Number(item.amount);

  });

  const categoryNames = Object.keys(categoryMap);

  const categoryAmounts = Object.values(categoryMap);



  const pieData = {

    labels: categoryNames,

    datasets: [

      {

        data: categoryAmounts,

        backgroundColor: [

          "#3B82F6",
          "#10B981",
          "#EF4444",
          "#F59E0B",
          "#8B5CF6",
          "#06B6D4",
          "#EC4899",

        ],

        borderWidth: 2,

      },

    ],

  };

 

  const months = [

    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",

  ];

  const monthlyExpense = Array(12).fill(0);

  expenses.forEach((item) => {

    if (!item.date) return;

    const month = new Date(item.date).getMonth();

    monthlyExpense[month] += Number(item.amount);

  });


  const barData = {

    labels: months,

    datasets: [

      {

        label: "Expenses",

        data: monthlyExpense,

        backgroundColor: "#6366F1",

        borderRadius: 10,

      },

    ],

  };



  const compareData = {

    labels: ["Income", "Expense"],

    datasets: [

      {

        data: [

          totalIncome,

          totalExpense,

        ],

        backgroundColor: [

          "#10B981",

          "#EF4444",

        ],

        borderRadius: 10,

      },

    ],

  };  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <h2 className="text-2xl font-bold dark:text-white">
          Loading Statistics...
        </h2>
      </div>
    );
  }

  return (
    <main className=" w-full bg-slate-50 dark:bg-slate-950 px-6 py-8">

      {/* Header */}

      <div className="">

        <div>

          <h1 className="text-4xl font-black dark:text-white">
            Statistics
          </h1>

          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Analyze your income, expenses and savings.
          </p>

        </div>

      </div>



      {/* Summary Cards */}

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {/* Balance */}

        <div className="rounded-3xl bg-linear-to-r from-indigo-600 to-blue-600 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <Wallet size={40} />

            <IndianRupee size={34} />

          </div>

          <p className="mt-6 uppercase text-sm tracking-widest">
            Total Balance
          </p>

          <h2 className="mt-3 text-4xl font-black">
            ₹{totalBalance.toLocaleString()}
          </h2>

        </div>



        {/* Income */}

        <div className="rounded-3xl bg-linear-to-r from-emerald-500 to-green-600 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <TrendingUp size={40} />

            <IndianRupee size={34} />

          </div>

          <p className="mt-6 uppercase text-sm tracking-widest">
            Total Income
          </p>

          <h2 className="mt-3 text-4xl font-black">
            ₹{totalIncome.toLocaleString()}
          </h2>

        </div>



        {/* Expense */}

        <div className="rounded-3xl bg-linear-to-r from-red-500 to-orange-500 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <TrendingDown size={40} />

            <IndianRupee size={34} />

          </div>

          <p className="mt-6 uppercase text-sm tracking-widest">
            Total Expense
          </p>

          <h2 className="mt-3 text-4xl font-black">
            ₹{totalExpense.toLocaleString()}
          </h2>

        </div>



        {/* Savings */}

        <div className="rounded-3xl bg-linear-to-r from-purple-600 to-pink-600 p-6 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <Wallet size={40} />

            <IndianRupee size={34} />

          </div>

          <p className="mt-6 uppercase text-sm tracking-widest">
            Savings
          </p>

          <h2 className="mt-3 text-4xl font-black">
            ₹{totalSaving.toLocaleString()}
          </h2>

        </div>

      </div>



      {/* Income vs Expense Graph */}

      <div className="mt-10 rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl">

        <h2 className="flex items-center gap-3 text-2xl font-black dark:text-white">

          <BarChart3 />

          Income vs Expense

        </h2>

        <div className="mt-8">

          <Bar
            data={compareData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  display: false,
                },
              },
              scales: {
                y: {
                  beginAtZero: true,
                },
              },
            }}
          />

        </div>

      </div>

            {/* ================= CATEGORY PIE CHART ================= */}

      <div className=" mt-10 grid gap-8 lg:grid-cols-2">

        <div className="rounded-3xl w-[99%] md:w-[99%] bg-white dark:bg-slate-900 p-8 ">

          <h2 className="flex items-center gap-3 text-2xl font-black dark:text-white">

            <PieChart />

            Category Wise Expense

          </h2>

          <div className="mt-8 flex justify-center">

            {categoryNames.length > 0 ? (

              <div className="w-full max-w-sm">

                <Pie
                  data={pieData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        position: "bottom",
                      },
                    },
                  }}
                />

              </div>

            ) : (

              <p className="text-slate-500">

                No Expense Data Available

              </p>

            )}

          </div>

        </div>





        {/* ================= MONTHLY BAR CHART ================= */}

        <div className="rounded-3xl w-[98%] md:w-[98%] bg-white dark:bg-slate-900 p-8 shadow-xl">

          <h2 className="flex items-center gap-3 text-2xl font-black dark:text-white">

            <BarChart3 />

            Monthly Expenses

          </h2>

          <div className="mt-8">

            <Bar
              data={barData}
              options={{
                responsive: true,

                plugins: {
                  legend: {
                    display: false,
                  },
                },

                scales: {
                  y: {
                    beginAtZero: true,
                  },
                },
              }}
            />

          </div>

        </div>

      </div>





      {/* ================= RECENT EXPENSES ================= */}

      <div className="mt-10 rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl">

        <h2 className="text-2xl font-black dark:text-white">

          Recent Expenses

        </h2>

        <div className="mt-8 space-y-4">

          {expenses.length === 0 ? (

            <p className="text-slate-500">

              No Expenses Found

            </p>

          ) : (

            expenses
              .slice(0, 5)
              .map((item) => (

                <div
                  key={item._id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-700 p-4"
                >

                  <div>

                    <h3 className="font-bold dark:text-white">

                      {item.title}

                    </h3>

                    <p className="text-sm text-slate-500">

                      {item.category} • {item.date}

                    </p>

                  </div>

                  <span className="text-lg font-black text-red-500">

                    ₹{Number(item.amount).toLocaleString()}

                  </span>

                </div>

              ))

          )}

        </div>

      </div>

    </main>

  );

};

export default Statistics;