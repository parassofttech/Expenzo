import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";


const CTASection = () => {

  const benefits = [
    "Track expenses easily",
    "Smart budget planning",
    "Advanced financial insights",
    "Secure data protection",
  ];


  return (
    <section
      className="
        relative
        overflow-hidden
        py-24
        bg-slate-50
        dark:bg-slate-900
      "
    >

      {/* Background Glow */}

      <div
        className="
          absolute
          -left-20
          top-20
          h-72
          w-72
          rounded-full
          bg-indigo-500/20
          blur-[100px]
        "
      />


      <div
        className="
          absolute
          -right-20
          bottom-10
          h-72
          w-72
          rounded-full
          bg-cyan-400/20
          blur-[100px]
        "
      />




      <div
        className="
          container
          relative
          mx-auto
          px-6
        "
      >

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
            overflow-hidden
            rounded-[3rem]
            bg-linear-to-br
            from-indigo-600
            via-blue-600
            to-cyan-500
            p-8
            text-white
            shadow-2xl
            md:p-14
          "
        >


          <div
            className="
              grid
              items-center
              gap-12
              lg:grid-cols-2
            "
          >



            {/* Left Content */}

            <div>


              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-white/20
                  px-5
                  py-2
                  text-sm
                  font-semibold
                  backdrop-blur-md
                "
              >

                <Sparkles size={17}/>

                Start Your Financial Journey

              </div>





              <h2
                className="
                  mt-6
                  text-4xl
                  font-black
                  leading-tight
                  md:text-5xl
                "
              >

                Ready To Take Control

                <span
                  className="
                    block
                  "
                >
                  Of Your Money?
                </span>

              </h2>




              <p
                className="
                  mt-5
                  max-w-xl
                  text-lg
                  leading-8
                  text-white/80
                "
              >

                Join thousands of users who are building better
                financial habits with smart expense tracking,
                budgeting and analytics.

              </p>





              {/* Benefits */}

              <div
                className="
                  mt-8
                  grid
                  gap-4
                  sm:grid-cols-2
                "
              >

                {
                  benefits.map((item,index)=>(

                    <div
                      key={index}
                      className="
                        flex
                        items-center
                        gap-3
                      "
                    >

                      <CheckCircle
                        size={20}
                        className="
                          text-white
                        "
                      />

                      <span
                        className="
                          text-sm
                          text-white/90
                        "
                      >
                        {item}
                      </span>


                    </div>

                  ))
                }

              </div>






              {/* Buttons */}

              <div
                className="
                  mt-10
                  flex
                  flex-wrap
                  gap-4
                "
              >

                <Link
                  to="/signup"
                  className="
                    group
                    flex
                    items-center
                    gap-2
                    rounded-2xl
                    bg-white
                    px-8
                    py-4
                    font-bold
                    text-indigo-600
                    shadow-lg
                    transition
                    hover:scale-105
                  "
                >

                  Get Started Free


                  <ArrowRight
                    size={20}
                    className="
                      transition
                      group-hover:translate-x-1
                    "
                  />


                </Link>




                <Link
                  to="/login"
                  className="
                    rounded-2xl
                    border
                    border-white/40
                    px-8
                    py-4
                    font-bold
                    text-white
                    backdrop-blur-md
                    transition
                    hover:bg-white/10
                  "
                >

                  Login

                </Link>


              </div>


            </div>







            {/* Right Card */}

            <motion.div

              animate={{
                y:[0,-15,0],
              }}

              transition={{
                duration:4,
                repeat:Infinity,
              }}

              className="
                rounded-2xl
                bg-white/10
                p-6
                backdrop-blur-xl
                border
                border-white/20
              "
            >

              <div
                className="
                  rounded-3xl
                  bg-white
                  p-6
                  text-slate-900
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

                    <p
                      className="
                        text-sm
                        text-slate-500
                      "
                    >
                      Monthly Saving
                    </p>


                    <h3
                      className="
                        mt-2
                        text-4xl
                        font-black
                      "
                    >
                      ₹25,000
                    </h3>


                  </div>



                  <div
                    className="
                      rounded-2xl
                      bg-green-100
                      p-3
                      text-green-600
                    "
                  >

                    <ShieldCheck />

                  </div>


                </div>




                <div
                  className="
                    mt-8
                    h-3
                    overflow-hidden
                    rounded-full
                    bg-slate-100
                  "
                >

                  <div
                    className="
                      h-full
                      w-[75%]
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
                    justify-between
                    text-sm
                    text-slate-500
                  "
                >

                  <span>
                    Saving Goal
                  </span>


                  <span>
                    75%
                  </span>


                </div>


              </div>


            </motion.div>



          </div>


        </motion.div>


      </div>


    </section>
  );
};


export default CTASection;