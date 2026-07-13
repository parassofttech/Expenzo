import { motion } from "framer-motion";
import {
  ReceiptText,
  BarChart3,
  PiggyBank,
  Target,
  ShieldCheck,
  WalletCards,
} from "lucide-react";


const FeaturesSection = () => {

  const features = [
    {
      icon: ReceiptText,
      title: "Smart Expense Tracking",
      description:
        "Track every transaction easily and organize your daily expenses with smart categories.",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Get detailed insights with beautiful charts and understand where your money goes.",
    },
    {
      icon: PiggyBank,
      title: "Budget Management",
      description:
        "Create monthly budgets and control your spending before you overspend.",
    },
    {
      icon: Target,
      title: "Savings Goals",
      description:
        "Set financial goals and track your progress to achieve them faster.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Data",
      description:
        "Your financial data stays protected with secure authentication and privacy.",
    },
    {
      icon: WalletCards,
      title: "Multiple Wallets",
      description:
        "Manage multiple accounts, cash, cards and digital wallets in one place.",
    },
  ];


  return (
    <section className="
      relative
      py-24
      bg-white
      dark:bg-slate-950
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
          transition={{
            duration:0.6,
          }}
        >

          <span className="
            inline-block
            rounded-full
            bg-indigo-100
            px-5
            py-2
            text-sm
            font-semibold
            text-indigo-600
            dark:bg-indigo-500/10
            dark:text-indigo-400
          ">
            Powerful Features
          </span>


          <h2 className="
            mt-6
            text-4xl
            font-black
            text-slate-900
            dark:text-white
            md:text-5xl
          ">

            Everything You Need To

            <span className="
              block
              bg-linear-to-r
              from-indigo-600
              to-cyan-500
              bg-clip-text
              text-transparent
            ">
              Manage Money Better
            </span>

          </h2>


          <p className="
            mt-5
            text-lg
            text-slate-600
            dark:text-slate-400
          ">
            Powerful tools designed to make your financial journey
            simple, smarter and stress free.
          </p>


        </motion.div>

      </div>





      {/* Feature Cards */}

      <div className="
        container
        mx-auto
        mt-16
        grid
        gap-6
        px-6
        sm:grid-cols-2
        lg:grid-cols-3
      ">


        {
          features.map((feature, index) => {

            const Icon = feature.icon;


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
                  delay:index * 0.1,
                }}

                whileHover={{
                  y:-8,
                }}

                className="
                  group
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-lg
                  transition-all
                  duration-300
                  hover:shadow-2xl
                  dark:border-slate-800
                  dark:bg-slate-900
                "
              >


                {/* Icon */}

                <div className="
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
                  shadow-lg
                  transition
                  group-hover:scale-110
                ">

                  <Icon size={26}/>

                </div>




                <h3 className="
                  mt-6
                  text-xl
                  font-bold
                  text-slate-900
                  dark:text-white
                ">

                  {feature.title}

                </h3>



                <p className="
                  mt-3
                  leading-7
                  text-slate-600
                  dark:text-slate-400
                ">

                  {feature.description}

                </p>




                <div className="
                  mt-6
                  h-1
                  w-0
                  rounded-full
                  bg-linear-to-r
                  from-indigo-600
                  to-cyan-500
                  transition-all
                  duration-500
                  group-hover:w-full
                "/>


              </motion.div>

            );

          })
        }


      </div>


    </section>
  );
};


export default FeaturesSection;