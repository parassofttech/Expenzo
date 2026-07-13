import { 
  Home,
  ArrowLeft,
  SearchX
} from "lucide-react";

import { 
  useNavigate 
} from "react-router-dom";

import { motion } from "framer-motion";



const NotFound = () => {


  const navigate = useNavigate();




  return (

    <main

      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-slate-50
      px-6
      dark:bg-slate-950
      "

    >


      <motion.div

        initial={{
          opacity:0,
          y:40
        }}

        animate={{
          opacity:1,
          y:0
        }}

        transition={{
          duration:0.5
        }}

        className="
        max-w-lg
        text-center
        rounded-3xl
        bg-white
        p-10
        shadow-2xl
        dark:bg-slate-900
        "

      >



        <div

          className="
          mx-auto
          flex
          h-24
          w-24
          items-center
          justify-center
          rounded-full
          bg-red-100
          text-red-600
          "

        >

          <SearchX size={50}/>

        </div>







        <h1

          className="
          mt-6
          text-7xl
          font-black
          text-indigo-600
          "

        >

          404

        </h1>







        <h2

          className="
          mt-4
          text-3xl
          font-black
          dark:text-white
          "

        >

          Page Not Found

        </h2>






        <p

          className="
          mt-3
          text-slate-500
          "

        >

          Sorry, the page you are looking for
          does not exist or has been moved.

        </p>







        <div

          className="
          mt-8
          flex
          flex-col
          gap-4
          sm:flex-row
          sm:justify-center
          "

        >




          <button

            onClick={()=>
              navigate("/")
            }

            className="
            flex
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-indigo-600
            px-6
            py-3
            font-bold
            text-white
            transition
            hover:scale-105
            "

          >

            <Home size={18}/>

            Go Home

          </button>








          <button

            onClick={()=>
              navigate(-1)
            }

            className="
            flex
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            px-6
            py-3
            font-bold
            dark:border-slate-700
            dark:text-white
            "

          >

            <ArrowLeft size={18}/>

            Go Back

          </button>





        </div>




      </motion.div>



    </main>

  );

};



export default NotFound;