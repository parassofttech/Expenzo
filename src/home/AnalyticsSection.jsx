import { motion } from "framer-motion";
import {
  PieChart,
  TrendingUp,
  ArrowUpRight,
  Wallet,
  Target,
} from "lucide-react";


const AnalyticsSection = () => {

  const categories = [
    {
      name: "Food",
      percent: "35%",
      amount: "₹12,500",
    },
    {
      name: "Shopping",
      percent: "25%",
      amount: "₹8,900",
    },
    {
      name: "Travel",
      percent: "20%",
      amount: "₹6,200",
    },
    {
      name: "Bills",
      percent: "15%",
      amount: "₹4,500",
    },
    {
      name: "Other",
      percent: "5%",
      amount: "₹1,200",
    },
  ];


  const months = [
    {
      month: "Jan",
      value: 45,
    },
    {
      month: "Feb",
      value: 70,
    },
    {
      month: "Mar",
      value: 55,
    },
    {
      month: "Apr",
      value: 85,
    },
    {
      month: "May",
      value: 65,
    },
    {
      month: "Jun",
      value: 90,
    },
  ];


  return (
    <section
      className="
        py-24
        bg-white
        dark:bg-slate-950
      "
    >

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

          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-indigo-100
              px-5
              py-2
              text-sm
              font-semibold
              text-indigo-600
              dark:bg-indigo-500/10
              dark:text-indigo-400
            "
          >
            <PieChart size={16}/>
            Smart Analytics
          </span>


          <h2
            className="
              mt-6
              text-4xl
              font-black
              text-slate-900
              dark:text-white
              md:text-5xl
            "
          >

            Understand Your Money

            <span
              className="
                block
                bg-linear-to-r
                from-indigo-600
                to-cyan-500
                bg-clip-text
                text-transparent
              "
            >
              With Powerful Insights
            </span>

          </h2>


          <p
            className="
              mt-5
              text-lg
              text-slate-600
              dark:text-slate-400
            "
          >
            Get detailed spending reports, category analysis and
            financial predictions to make smarter decisions.
          </p>


        </motion.div>

      </div>





      {/* Analytics Dashboard */}

      <div
        className="
          container
          mx-auto
          mt-16
          grid
          gap-8
          px-6
          lg:grid-cols-2
        "
      >



        {/* Spending Chart */}

        <motion.div
          initial={{
            opacity:0,
            x:-40,
          }}
          whileInView={{
            opacity:1,
            x:0,
          }}
          viewport={{
            once:true,
          }}
          className="
            rounded-3xl
            border
            border-slate-200
            bg-white
            p-8
            shadow-xl
            dark:border-slate-800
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

            <div>

              <h3
                className="
                  text-xl
                  font-bold
                  dark:text-white
                "
              >
                Monthly Spending
              </h3>


              <p
                className="
                  mt-1
                  text-sm
                  text-slate-500
                "
              >
                Last 6 Months
              </p>

            </div>


            <div
              className="
                rounded-2xl
                bg-green-100
                p-3
                text-green-600
                dark:bg-green-500/20
              "
            >
              <TrendingUp/>
            </div>


          </div>





          {/* Bar Chart */}

          <div
            className="
              mt-10
              flex
              h-64
              items-end
              gap-4
            "
          >

            {
              months.map((item,index)=>(

                <div
                  key={index}
                  className="
                    flex
                    flex-1
                    flex-col
                    items-center
                    gap-3
                  "
                >

                  <motion.div
                    initial={{
                      height:0,
                    }}
                    whileInView={{
                      height:`${item.value}%`,
                    }}
                    transition={{
                      duration:0.8,
                      delay:index*0.1,
                    }}
                    className="
                      w-full
                      rounded-t-2xl
                      bg-linear-to-t
                      from-indigo-600
                      to-cyan-400
                    "
                  />


                  <span
                    className="
                      text-xs
                      text-slate-500
                    "
                  >
                    {item.month}
                  </span>


                </div>

              ))
            }

          </div>


        </motion.div>







        {/* Category Analysis */}

        <motion.div
          initial={{
            opacity:0,
            x:40,
          }}
          whileInView={{
            opacity:1,
            x:0,
          }}
          viewport={{
            once:true,
          }}
          className="
            rounded-3xl
            border
            border-slate-200
            bg-white
            p-8
            shadow-xl
            dark:border-slate-800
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

            <h3
              className="
                text-xl
                font-bold
                dark:text-white
              "
            >
              Expense Categories
            </h3>


            <Wallet
              className="text-indigo-600"
            />


          </div>




          <div
            className="
              mt-8
              space-y-5
            "
          >

            {
              categories.map((item,index)=>(

                <div
                  key={index}
                >

                  <div
                    className="
                      mb-2
                      flex
                      justify-between
                    "
                  >

                    <span
                      className="
                        font-medium
                        dark:text-white
                      "
                    >
                      {item.name}
                    </span>


                    <span
                      className="
                        text-sm
                        text-slate-500
                      "
                    >
                      {item.amount}
                    </span>


                  </div>



                  <div
                    className="
                      h-3
                      overflow-hidden
                      rounded-full
                      bg-slate-100
                      dark:bg-slate-800
                    "
                  >

                    <motion.div
                      initial={{
                        width:0,
                      }}
                      whileInView={{
                        width:item.percent,
                      }}
                      transition={{
                        duration:1,
                        delay:index*0.1,
                      }}
                      className="
                        h-full
                        rounded-full
                        bg-linear-to-r
                        from-indigo-600
                        to-cyan-400
                      "
                    />


                  </div>


                </div>

              ))
            }


          </div>





          {/* Insight Card */}

          <div
            className="
              mt-8
              flex
              items-center
              gap-4
              rounded-2xl
              bg-linear-to-r
              from-indigo-600
              to-cyan-500
              p-5
              text-white
            "
          >

            <Target size={32}/>

            <div>

              <h4
                className="
                  font-bold
                "
              >
                Saving Opportunity
              </h4>

              <p
                className="
                  text-sm
                  text-white/80
                "
              >
                You can save ₹5,000 more every month.
              </p>

            </div>


            <ArrowUpRight
              className="ml-auto"
            />


          </div>


        </motion.div>


      </div>


    </section>
  );
};


export default AnalyticsSection;