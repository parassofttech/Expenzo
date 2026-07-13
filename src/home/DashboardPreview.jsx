import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  TrendingUp,
  Coffee,
  Car,
  ShoppingBag,
  Home,
} from "lucide-react";


const DashboardPreview = () => {

  const transactions = [
    {
      title: "Food & Dining",
      amount: "-₹850",
      icon: Coffee,
      color: "text-red-500",
      bg: "bg-red-100 dark:bg-red-500/20",
    },
    {
      title: "Transport",
      amount: "-₹1200",
      icon: Car,
      color: "text-blue-500",
      bg: "bg-blue-100 dark:bg-blue-500/20",
    },
    {
      title: "Shopping",
      amount: "-₹2500",
      icon: ShoppingBag,
      color: "text-purple-500",
      bg: "bg-purple-100 dark:bg-purple-500/20",
    },
    {
      title: "Rent & Bills",
      amount: "-₹8000",
      icon: Home,
      color: "text-green-500",
      bg: "bg-green-100 dark:bg-green-500/20",
    },
  ];


  return (
    <section className="
      relative
      py-24
      bg-slate-50
      dark:bg-slate-900
    ">


      {/* Heading */}

      <div className="
        mx-auto
        max-w-3xl
        px-6
        text-center
      ">

        <motion.div
          initial={{
            opacity:0,
            y:30,
          }}
          whileInView={{
            opacity:1,
            y:0,
          }}
          viewport={{
            once:true,
          }}
        >

          <span className="
            rounded-full
            bg-cyan-100
            px-5
            py-2
            text-sm
            font-semibold
            text-cyan-600
            dark:bg-cyan-500/10
            dark:text-cyan-400
          ">
            Dashboard Preview
          </span>


          <h2 className="
            mt-6
            text-4xl
            font-black
            text-slate-900
            dark:text-white
            md:text-5xl
          ">

            Your Complete Financial

            <span className="
              block
              bg-linear-to-r
              from-indigo-600
              to-cyan-500
              bg-clip-text
              text-transparent
            ">
              Dashboard In One View
            </span>


          </h2>


          <p className="
            mt-5
            text-lg
            text-slate-600
            dark:text-slate-400
          ">
            Monitor your balance, expenses, income and savings with
            beautiful real-time insights.
          </p>


        </motion.div>

      </div>





      {/* Dashboard */}

      <motion.div

        initial={{
          opacity:0,
          y:60,
        }}

        whileInView={{
          opacity:1,
          y:0,
        }}

        viewport={{
          once:true,
        }}

        transition={{
          duration:0.7,
        }}

        className="
          container
          mx-auto
          mt-16
          px-6
        "
      >


        <div className="
          rounded-[2.5rem]
          border
          border-slate-200
          bg-white
          p-6
          shadow-2xl
          dark:border-slate-800
          dark:bg-slate-950
          md:p-10
        ">


          {/* Top Cards */}

          <div className="
            grid
            gap-6
            md:grid-cols-3
          ">


            {/* Balance */}

            <div className="
              rounded-3xl
              bg-linear-to-br
              from-indigo-600
              to-cyan-500
              p-6
              text-white
            ">

              <div className="
                flex
                items-center
                justify-between
              ">

                <Wallet />

                <span className="
                  rounded-full
                  bg-white/20
                  px-3
                  py-1
                  text-xs
                ">
                  Monthly
                </span>

              </div>


              <p className="
                mt-8
                text-sm
                text-white/80
              ">
                Total Balance
              </p>


              <h3 className="
                mt-2
                text-4xl
                font-black
              ">
                ₹85,420
              </h3>


              <div className="
                mt-5
                flex
                items-center
                gap-2
                text-sm
              ">

                <ArrowUpRight size={18}/>

                12.5% Growth

              </div>


            </div>





            {/* Income */}

            <div className="
              rounded-3xl
              border
              border-slate-200
              p-6
              dark:border-slate-800
            ">


              <div className="
                flex
                items-center
                justify-between
              ">

                <p className="text-slate-500">
                  Income
                </p>


                <ArrowUpRight
                  className="text-green-500"
                />

              </div>


              <h3 className="
                mt-5
                text-3xl
                font-black
                dark:text-white
              ">
                ₹1,20,000
              </h3>


              <p className="
                mt-3
                text-sm
                text-green-500
              ">
                +18% from last month
              </p>


            </div>





            {/* Expense */}

            <div className="
              rounded-3xl
              border
              border-slate-200
              p-6
              dark:border-slate-800
            ">


              <div className="
                flex
                items-center
                justify-between
              ">

                <p className="text-slate-500">
                  Expense
                </p>


                <ArrowDownRight
                  className="text-red-500"
                />

              </div>


              <h3 className="
                mt-5
                text-3xl
                font-black
                dark:text-white
              ">
                ₹34,580
              </h3>


              <p className="
                mt-3
                text-sm
                text-red-500
              ">
                -5% less spending
              </p>


            </div>


          </div>





          {/* Middle Section */}

          <div className="
            mt-8
            grid
            gap-8
            lg:grid-cols-2
          ">


            {/* Chart */}

            <div className="
              rounded-3xl
              border
              border-slate-200
              p-6
              dark:border-slate-800
            ">

              <h3 className="
                text-xl
                font-bold
                dark:text-white
              ">
                Spending Analytics
              </h3>


              <div className="
                mt-8
                flex
                h-52
                items-end
                gap-4
              ">


                {
                  [40,70,55,90,65,80,45].map((height,index)=>(

                    <motion.div
                      key={index}
                      initial={{
                        height:0
                      }}
                      whileInView={{
                        height:`${height}%`
                      }}
                      transition={{
                        delay:index*0.1
                      }}
                      className="
                        flex-1
                        rounded-t-xl
                        bg-linear-to-t
                        from-indigo-600
                        to-cyan-400
                      "
                    />

                  ))
                }


              </div>


            </div>





            {/* Transactions */}

            <div className="
              rounded-3xl
              border
              border-slate-200
              p-6
              dark:border-slate-800
            ">

              <h3 className="
                text-xl
                font-bold
                dark:text-white
              ">
                Recent Expenses
              </h3>



              <div className="
                mt-6
                space-y-4
              ">


                {
                  transactions.map((item,index)=>{

                    const Icon=item.icon;


                    return (

                      <div
                        key={index}
                        className="
                          flex
                          items-center
                          justify-between
                        "
                      >

                        <div className="
                          flex
                          items-center
                          gap-3
                        ">

                          <div className={`
                            h-11
                            w-11
                            rounded-xl
                            ${item.bg}
                            flex
                            items-center
                            justify-center
                          `}>

                            <Icon
                              size={20}
                              className={item.color}
                            />

                          </div>


                          <p className="
                            font-medium
                            dark:text-white
                          ">
                            {item.title}
                          </p>


                        </div>


                        <span className="
                          font-bold
                          text-red-500
                        ">
                          {item.amount}
                        </span>


                      </div>

                    );

                  })
                }


              </div>


            </div>


          </div>


        </div>


      </motion.div>


    </section>
  );
};


export default DashboardPreview;