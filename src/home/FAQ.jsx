import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";


const FAQ = () => {

  const [openIndex, setOpenIndex] = useState(null);


  const faqs = [
    {
      question: "What is an Expense Tracker?",
      answer:
        "An Expense Tracker helps you record, organize and analyze your income and spending so you can manage your money better.",
    },
    {
      question: "Can I create monthly budgets?",
      answer:
        "Yes, you can create custom budgets for food, travel, shopping, bills and other categories to control your expenses.",
    },
    {
      question: "Does it provide spending analytics?",
      answer:
        "Yes, you get detailed charts and insights that show your spending habits and help you make smarter financial decisions.",
    },
    {
      question: "Is my financial data secure?",
      answer:
        "Yes, your data is protected with secure authentication and privacy-focused systems.",
    },
    {
      question: "Can I track multiple wallets?",
      answer:
        "Yes, you can manage cash, bank accounts, cards and digital wallets from one dashboard.",
    },
    {
      question: "Is the Expense Tracker mobile friendly?",
      answer:
        "Yes, the application is fully responsive and works smoothly on mobile, tablet and desktop devices.",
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

            <HelpCircle size={17}/>

            Frequently Asked Questions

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

            Everything You Need To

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
              Know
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
            Find answers to common questions about our expense
            management platform.
          </p>


        </motion.div>

      </div>





      {/* FAQ Accordion */}

      <div
        className="
          container
          mx-auto
          mt-14
          max-w-4xl
          space-y-5
          px-6
        "
      >

        {
          faqs.map((faq,index)=>(

            <motion.div

              key={index}

              initial={{
                opacity:0,
                y:20,
              }}

              whileInView={{
                opacity:1,
                y:0,
              }}

              viewport={{
                once:true,
              }}

              transition={{
                delay:index*0.1,
              }}

              className="
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                shadow-md
                dark:border-slate-800
                dark:bg-slate-900
              "
            >


              <button

                onClick={()=> 
                  setOpenIndex(
                    openIndex === index ? null : index
                  )
                }

                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  gap-5
                  p-6
                  text-left
                "
              >

                <span
                  className="
                    text-lg
                    font-bold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {faq.question}
                </span>


                <motion.div
                  animate={{
                    rotate:
                    openIndex === index ? 180 : 0,
                  }}
                  transition={{
                    duration:0.3,
                  }}
                  className="
                    rounded-full
                    bg-indigo-100
                    p-2
                    text-indigo-600
                    dark:bg-indigo-500/20
                  "
                >

                  <ChevronDown size={20}/>

                </motion.div>


              </button>





              <motion.div

                initial={false}

                animate={{
                  height:
                  openIndex === index
                  ? "auto"
                  : 0,

                  opacity:
                  openIndex === index
                  ? 1
                  : 0,
                }}

                className="
                  overflow-hidden
                "

              >

                <p
                  className="
                    px-6
                    pb-6
                    leading-7
                    text-slate-600
                    dark:text-slate-400
                  "
                >

                  {faq.answer}

                </p>


              </motion.div>


            </motion.div>

          ))
        }


      </div>


    </section>
  );
};


export default FAQ;