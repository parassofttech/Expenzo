import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";


const Testimonials = () => {

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Software Developer",
      image: "https://i.pravatar.cc/150?img=12",
      review:
        "This expense tracker completely changed how I manage my money. The analytics are amazing and very easy to understand.",
    },
    {
      name: "Priya Verma",
      role: "Business Owner",
      image: "https://i.pravatar.cc/150?img=47",
      review:
        "I can easily track my business expenses and savings goals. The dashboard looks premium and feels very smooth.",
    },
    {
      name: "Amit Singh",
      role: "Freelancer",
      image: "https://i.pravatar.cc/150?img=33",
      review:
        "The budgeting features helped me control unnecessary spending and save more every month.",
    },
  ];


  return (
    <section
      className="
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

            <Star size={16}/>

            User Reviews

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

            Loved By Thousands Of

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
              Happy Users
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
            See how people are improving their financial habits
            with our smart expense management platform.
          </p>


        </motion.div>

      </div>





      {/* Cards */}

      <div
        className="
          container
          mx-auto
          mt-16
          grid
          gap-8
          px-6
          md:grid-cols-2
          lg:grid-cols-3
        "
      >

        {
          testimonials.map((item,index)=>(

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
                y:-10,
              }}

              className="
                relative
                rounded-3xl
                border
                border-slate-200
                bg-white
                p-8
                shadow-lg
                transition-all
                dark:border-slate-800
                dark:bg-slate-950
              "
            >


              {/* Quote Icon */}

              <div
                className="
                  absolute
                  right-6
                  top-6
                  rounded-2xl
                  bg-indigo-100
                  p-3
                  text-indigo-600
                  dark:bg-indigo-500/20
                "
              >

                <Quote size={22}/>

              </div>




              {/* Stars */}

              <div
                className="
                  flex
                  gap-1
                "
              >

                {
                  [1,2,3,4,5].map((star)=>(
                    <Star
                      key={star}
                      size={18}
                      className="
                        fill-yellow-400
                        text-yellow-400
                      "
                    />
                  ))
                }

              </div>




              {/* Review */}

              <p
                className="
                  mt-6
                  leading-7
                  text-slate-600
                  dark:text-slate-300
                "
              >

                "{item.review}"

              </p>





              {/* User */}

              <div
                className="
                  mt-8
                  flex
                  items-center
                  gap-4
                "
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="
                    h-14
                    w-14
                    rounded-full
                    object-cover
                  "
                />


                <div>

                  <h3
                    className="
                      font-bold
                      text-slate-900
                      dark:text-white
                    "
                  >
                    {item.name}
                  </h3>


                  <p
                    className="
                      text-sm
                      text-slate-500
                    "
                  >
                    {item.role}
                  </p>


                </div>


              </div>


            </motion.div>


          ))
        }


      </div>


    </section>
  );
};


export default Testimonials;