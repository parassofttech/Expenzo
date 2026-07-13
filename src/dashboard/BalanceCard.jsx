import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";

const BalanceCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="
        relative overflow-hidden
        rounded-3xl
        p-6
        text-white
        bg-linear-to-br from-indigo-600 via-blue-600 to-cyan-500
        shadow-xl
      "
    >

      {/* Background Blur Circles */}

      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

      <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />


      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="
              h-12 w-12 
              rounded-2xl 
              bg-white/20
              flex items-center justify-center
              backdrop-blur-md
            ">
              <Wallet size={25} />
            </div>


            <div>
              <p className="text-sm text-white/80">
                Total Balance
              </p>

              <h2 className="text-3xl font-extrabold">
                ₹85,420
              </h2>
            </div>

          </div>


          <span className="
            px-3 py-1
            rounded-full
            bg-white/20
            text-xs
            backdrop-blur-md
          ">
            This Month
          </span>

        </div>



        {/* Divider */}

        <div className="my-6 h-px bg-white/20" />



        {/* Stats */}

        <div className="grid grid-cols-2 gap-4">


          {/* Income */}

          <div className="
            rounded-2xl
            bg-white/10
            p-4
            backdrop-blur-md
          ">

            <div className="flex items-center gap-2 mb-2">

              <div className="
                h-8 w-8
                rounded-lg
                bg-green-400/20
                flex items-center justify-center
              ">
                <TrendingUp size={17} />
              </div>


              <p className="text-sm text-white/80">
                Income
              </p>

            </div>


            <h3 className="text-xl font-bold">
              ₹1,20,000
            </h3>

          </div>




          {/* Expense */}

          <div className="
            rounded-2xl
            bg-white/10
            p-4
            backdrop-blur-md
          ">

            <div className="flex items-center gap-2 mb-2">

              <div className="
                h-8 w-8
                rounded-lg
                bg-red-400/20
                flex items-center justify-center
              ">
                <TrendingDown size={17} />
              </div>


              <p className="text-sm text-white/80">
                Expense
              </p>

            </div>


            <h3 className="text-xl font-bold">
              ₹34,580
            </h3>


          </div>


        </div>



        {/* Saving Progress */}

        <div className="mt-6">


          <div className="flex justify-between mb-2">

            <p className="text-sm text-white/80">
              Saving Goal
            </p>


            <p className="text-sm font-semibold">
              75%
            </p>

          </div>



          <div className="
            h-3
            w-full
            bg-white/20
            rounded-full
            overflow-hidden
          ">

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "75%" }}
              transition={{ duration: 1 }}
              className="
                h-full
                rounded-full
                bg-white
              "
            />

          </div>


        </div>


      </div>

    </motion.div>
  );
};


export default BalanceCard;