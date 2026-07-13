import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, ShieldCheck, TrendingUp } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const HeroSection = () => {

  const navigate = useNavigate()

  const token = localStorage.getItem("token")
  const handledashboard =()=>{
      if(token){
        navigate("/dashboard")
      }
      else{
        navigate("/login")
      }
  }
  return (
    <section className="relative min-h-screen overflow-hidden bg-linear-to-br from-slate-50 via-white to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">

      {/* Background Glow */}

      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-[120px]" />

      <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-cyan-400/20 blur-[120px]" />


      <div className="container mx-auto px-6 py-20">

        <div className="grid items-center gap-14 lg:grid-cols-2">


          {/* LEFT CONTENT */}

          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
            }}
          >


            {/* Badge */}

            <motion.div
              initial={{
                opacity: 0,
                y: -20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="
                mb-6
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-indigo-200
                bg-indigo-100
                px-5
                py-2
                text-sm
                font-semibold
                text-indigo-700
                dark:border-indigo-500/30
                dark:bg-indigo-500/10
                dark:text-indigo-300
              "
            >
              <Sparkles size={18} />

              Smart Expense Management

            </motion.div>



            {/* Heading */}

            <motion.h1
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
              }}
              className="
                text-5xl
                font-black
                leading-tight
                text-slate-900
                dark:text-white
                md:text-6xl
              "
            >

              Take Control Of

              <span className="
                block
                bg-linear-to-r
                from-indigo-600
                via-blue-500
                to-cyan-500
                bg-clip-text
                text-transparent
              ">
                Your Money
              </span>

              With Smart Tracking


            </motion.h1>




            {/* Description */}

            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.4,
              }}
              className="
                mt-6
                max-w-xl
                text-lg
                leading-8
                text-slate-600
                dark:text-slate-300
              "
            >
              Track expenses, manage budgets, analyze spending habits and
              achieve your financial goals with an intelligent expense
              management platform.
            </motion.p>




            {/* Buttons */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.5,
              }}
              className="mt-8 flex flex-wrap gap-4"
            >

              <button
                onClick={handledashboard}
                className="
                  group
                  flex
                  items-center
                  gap-2
                  rounded-2xl
                  bg-linear-to-r
                  from-indigo-600
                  to-cyan-500
                  px-8
                  py-4
                  font-bold
                  text-white
                  shadow-xl
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >

                Start Tracking

                <ArrowRight
                  size={20}
                  className="transition group-hover:translate-x-1"
                />

              </button>



              <button
                className="
                  flex
                  items-center
                  gap-2
                  rounded-2xl
                  border
                  border-slate-300
                  bg-white
                  px-8
                  py-4
                  font-bold
                  text-slate-700
                  transition-all
                  hover:scale-105
                  dark:border-slate-700
                  dark:bg-slate-900
                  dark:text-white
                "
              >

                <Play size={18} />

                Watch Demo

              </button>


            </motion.div>




            {/* Stats */}

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.7,
              }}
              className="
                mt-12
                grid
                grid-cols-3
                gap-6
              "
            >

              <div>
                <h3 className="
                  text-3xl
                  font-black
                  text-indigo-600
                ">
                  50K+
                </h3>

                <p className="text-sm text-slate-500">
                  Users
                </p>
              </div>


              <div>
                <h3 className="
                  text-3xl
                  font-black
                  text-cyan-500
                ">
                  ₹20M+
                </h3>

                <p className="text-sm text-slate-500">
                  Tracked
                </p>
              </div>


              <div>
                <h3 className="
                  text-3xl
                  font-black
                  text-violet-500
                ">
                  99%
                </h3>

                <p className="text-sm text-slate-500">
                  Secure
                </p>
              </div>


            </motion.div>


          </motion.div>





          {/* RIGHT SIDE DASHBOARD MOCKUP */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative"
          >


            <div className="
              relative
              rounded-[2.5rem]
              border
              border-white/40
              bg-white/70
              p-6
              shadow-2xl
              backdrop-blur-xl
              dark:border-slate-700
              dark:bg-slate-900/70
            ">


              <div className="
                flex
                items-center
                justify-between
              ">

                <div>

                  <p className="text-sm text-slate-500">
                    Total Balance
                  </p>

                  <h2 className="
                    mt-2
                    text-4xl
                    font-black
                    dark:text-white
                  ">
                    ₹85,420
                  </h2>

                </div>


                <div className="
                  rounded-2xl
                  bg-indigo-100
                  p-4
                  text-indigo-600
                ">
                  <TrendingUp size={28}/>
                </div>


              </div>



              {/* Chart Placeholder */}

              <div className="
                mt-8
                h-40
                rounded-3xl
                bg-linear-to-r
                from-indigo-500
                to-cyan-400
                opacity-90
              " />



              {/* Bottom Cards */}

              <div className="
                mt-6
                grid
                grid-cols-2
                gap-4
              ">

                <div className="
                  rounded-2xl
                  bg-green-50
                  p-4
                  dark:bg-green-500/10
                ">

                  <p className="text-sm text-slate-500">
                    Income
                  </p>

                  <h3 className="
                    mt-2
                    text-xl
                    font-bold
                    text-green-600
                  ">
                    ₹1,20,000
                  </h3>

                </div>



                <div className="
                  rounded-2xl
                  bg-red-50
                  p-4
                  dark:bg-red-500/10
                ">

                  <p className="text-sm text-slate-500">
                    Expense
                  </p>

                  <h3 className="
                    mt-2
                    text-xl
                    font-bold
                    text-red-600
                  ">
                    ₹34,580
                  </h3>

                </div>


              </div>


            </div>




            {/* Floating Security Card */}

            <motion.div
              animate={{
                y:[0,-15,0],
              }}
              transition={{
                duration:3,
                repeat:Infinity,
              }}
              className="
                absolute
                -bottom-6
                -left-8
                flex
                items-center
                gap-3
                rounded-2xl
                bg-white
                px-5
                py-4
                shadow-xl
                dark:bg-slate-900
              "
            >

              <ShieldCheck className="text-green-500"/>

              <div>

                <p className="font-bold dark:text-white">
                  Secure
                </p>

                <p className="text-xs text-slate-500">
                  Your data protected
                </p>

              </div>

            </motion.div>


          </motion.div>



        </div>

      </div>

    </section>
  );
};


export default HeroSection;