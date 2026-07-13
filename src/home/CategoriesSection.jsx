import { motion } from "framer-motion";
import {
  Utensils,
  Car,
  ShoppingBag,
  Home,
  Film,
  HeartPulse,
  GraduationCap,
  Plane,
  ArrowRight,
} from "lucide-react";


const CategoriesSection = () => {

  const categories = [
    {
      title: "Food & Dining",
      amount: "₹12,500",
      icon: Utensils,
      color: "from-orange-500 to-yellow-400",
      description: "Track restaurants, groceries and daily food expenses.",
    },
    {
      title: "Transport",
      amount: "₹6,200",
      icon: Car,
      color: "from-blue-600 to-cyan-400",
      description: "Manage fuel, travel and transportation costs.",
    },
    {
      title: "Shopping",
      amount: "₹8,900",
      icon: ShoppingBag,
      color: "from-purple-600 to-pink-400",
      description: "Monitor your shopping and personal purchases.",
    },
    {
      title: "Home & Bills",
      amount: "₹15,000",
      icon: Home,
      color: "from-green-600 to-emerald-400",
      description: "Keep track of rent, electricity and subscriptions.",
    },
    {
      title: "Entertainment",
      amount: "₹3,500",
      icon: Film,
      color: "from-red-500 to-orange-400",
      description: "Control movies, games and entertainment spending.",
    },
    {
      title: "Health",
      amount: "₹4,800",
      icon: HeartPulse,
      color: "from-pink-500 to-rose-400",
      description: "Manage medical and fitness related expenses.",
    },
    {
      title: "Education",
      amount: "₹7,200",
      icon: GraduationCap,
      color: "from-indigo-600 to-blue-400",
      description: "Track courses, books and learning expenses.",
    },
    {
      title: "Travel",
      amount: "₹10,000",
      icon: Plane,
      color: "from-cyan-500 to-teal-400",
      description: "Plan trips and manage travel budgets.",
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
              rounded-full
              bg-cyan-100
              px-5
              py-2
              text-sm
              font-semibold
              text-cyan-600
              dark:bg-cyan-500/10
              dark:text-cyan-400
            "
          >
            Expense Categories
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

            Organize Every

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
              Expense Category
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
            Categorize your spending and understand exactly where
            your money goes every month.
          </p>


        </motion.div>


      </div>





      {/* Category Cards */}

      <div
        className="
          container
          mx-auto
          mt-16
          grid
          gap-6
          px-6
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >


        {
          categories.map((category,index)=>{

            const Icon = category.icon;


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
                  delay:index*0.08,
                }}

                whileHover={{
                  y:-10,
                }}

                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-6
                  shadow-lg
                  dark:border-slate-800
                  dark:bg-slate-900
                "
              >


                {/* Gradient Background */}

                <div
                  className={`
                    absolute
                    -right-10
                    -top-10
                    h-32
                    w-32
                    rounded-full
                    bg-linear-to-br
                    ${category.color}
                    opacity-20
                    blur-2xl
                  `}
                />



                {/* Icon */}

                <div
                  className={`
                    relative
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-linear-to-r
                    ${category.color}
                    text-white
                    shadow-lg
                    transition
                    group-hover:scale-110
                  `}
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
                  {category.title}
                </h3>



                <p
                  className="
                    mt-2
                    text-sm
                    leading-6
                    text-slate-500
                    dark:text-slate-400
                  "
                >
                  {category.description}
                </p>




                <div
                  className="
                    mt-6
                    flex
                    items-center
                    justify-between
                  "
                >

                  <span
                    className="
                      text-lg
                      font-black
                      text-indigo-600
                    "
                  >
                    {category.amount}
                  </span>


                  <button
                    className="
                      rounded-xl
                      bg-slate-100
                      p-2
                      transition
                      hover:bg-indigo-100
                      dark:bg-slate-800
                    "
                  >

                    <ArrowRight
                      size={18}
                      className="
                        text-indigo-600
                      "
                    />

                  </button>


                </div>



              </motion.div>

            );

          })
        }


      </div>


    </section>
  );
};


export default CategoriesSection;