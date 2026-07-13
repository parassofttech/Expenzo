import { motion } from "framer-motion";
import {
  Target,
  Wallet,
  TrendingDown,
  CheckCircle,
  ArrowRight,
} from "lucide-react";


const BudgetSection = () => {

  const budgets = [
    {
      title: "Food Budget",
      spent: "₹8,500",
      limit: "₹15,000",
      progress: "56%",
      icon: Wallet,
    },
    {
      title: "Travel Budget",
      spent: "₹5,200",
      limit: "₹10,000",
      progress: "52%",
      icon: Target,
    },
    {
      title: "Shopping Budget",
      spent: "₹12,000",
      limit: "₹15,000",
      progress: "80%",
      icon: TrendingDown,
    },
  ];


  return (
    <section
      className="
        relative
        py-24
        bg-slate-50
        dark:bg-slate-900
      "
    >

      {/* Heading */}

      <div
        className="
          mx-auto
          max-w-3xl
          px-6
          text-center
        "
      >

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
              bg-green-100
              px-5
              py-2
              text-sm
              font-semibold
              text-green-600
              dark:bg-green-500/10
              dark:text-green-400
            "
          >
            <Target size={16}/>
            Smart Budget Planner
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

            Plan Your Budget,

            <span
              className="
                block
                bg-linear-to-r
                from-green-500
                to-cyan-500
                bg-clip-text
                text-transparent
              "
            >
              Save More Money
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
            Set spending limits, monitor progress and achieve your
            financial goals without stress.
          </p>


        </motion.div>

      </div>





      {/* Budget Cards */}

      <div
        className="
          container
          mx-auto
          mt-16
          grid
          gap-6
          px-6
          lg:grid-cols-3
        "
      >


        {
          budgets.map((budget,index)=>{

            const Icon = budget.icon;


            return (

              <motion.div

                key={index}

                initial={{
                  opacity:0,
                  y:40,
                }}

                whileInView={{
                  opacity:1,
                  y:0,
                }}

                viewport={{
                  once:true,
                }}

                transition={{
                  delay:index*0.15,
                }}

                whileHover={{
                  y:-8,
                }}

                className="
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-7
                  shadow-lg
                  dark:border-slate-800
                  dark:bg-slate-950
                "
              >


                {/* Icon */}

                <div
                  className="
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-linear-to-r
                    from-indigo-600
                    to-cyan-500
                    text-white
                  "
                >

                  <Icon size={26}/>

                </div>




                <h3
                  className="
                    mt-6
                    text-xl
                    font-bold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {budget.title}
                </h3>



                <div
                  className="
                    mt-5
                    flex
                    items-center
                    justify-between
                  "
                >

                  <p
                    className="
                      text-slate-500
                    "
                  >
                    Spent
                  </p>


                  <p
                    className="
                      font-bold
                      dark:text-white
                    "
                  >
                    {budget.spent}
                  </p>


                </div>



                <div
                  className="
                    mt-2
                    flex
                    items-center
                    justify-between
                  "
                >

                  <p
                    className="
                      text-slate-500
                    "
                  >
                    Limit
                  </p>


                  <p
                    className="
                      font-bold
                      dark:text-white
                    "
                  >
                    {budget.limit}
                  </p>


                </div>





                {/* Progress */}

                <div
                  className="
                    mt-6
                    h-3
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
                      width:budget.progress,
                    }}

                    transition={{
                      duration:1,
                    }}

                    className="
                      h-full
                      rounded-full
                      bg-linear-to-r
                      from-indigo-600
                      to-cyan-500
                    "
                  />

                </div>



                <div
                  className="
                    mt-4
                    flex
                    items-center
                    justify-between
                  "
                >

                  <span
                    className="
                      text-sm
                      text-slate-500
                    "
                  >
                    {budget.progress} Used
                  </span>


                  <CheckCircle
                    size={20}
                    className="
                      text-green-500
                    "
                  />


                </div>


              </motion.div>


            );

          })
        }


      </div>






      {/* Bottom CTA */}

      <motion.div

        initial={{
          opacity:0,
          y:40,
        }}

        whileInView={{
          opacity:1,
          y:0,
        }}

        viewport={{
          once:true,
        }}

        className="
          container
          mx-auto
          mt-12
          px-6
        "
      >

        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-6
            rounded-3xl
            bg-;inear-to-r
            from-indigo-600
            to-cyan-500
            p-8
            text-white
            md:flex-row
          "
        >

          <div>

            <h3
              className="
                text-2xl
                font-black
              "
            >
              Ready To Build Better Money Habits?
            </h3>


            <p
              className="
                mt-2
                text-white/80
              "
            >
              Start tracking your expenses and reach your goals faster.
            </p>

          </div>



          <button
            className="
              flex
              items-center
              gap-2
              rounded-2xl
              bg-white
              px-6
              py-3
              font-bold
              text-indigo-600
              transition
              hover:scale-105
            "
          >

            Create Budget

            <ArrowRight size={18}/>

          </button>


        </div>


      </motion.div>


    </section>
  );
};


export default BudgetSection;