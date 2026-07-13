import {
  Wallet,
  

  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";


const Footer = () => {

  const quickLinks = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Dashboard",
      path: "/dashboard",
    },
    {
      name: "Transactions",
      path: "/transactions",
    },
    {
      name: "Budget",
      path: "/budget",
    },
    {
      name: "Analytics",
      path: "/analytics",
    },
  ];


  const resources = [
    "Expense Guide",
    "Money Tips",
    "Budget Planner",
    "Financial Blog",
    "Help Center",
  ];


  return (
    <footer
      className="
        bg-slate-950
        text-white
      "
    >


      {/* Main Footer */}

      <div
        className="
          container
          mx-auto
          grid
          gap-10
          px-6
          py-16
          md:grid-cols-2
          lg:grid-cols-4
        "
      >



        {/* Brand */}

        <div>

          <Link
            to="/"
            className="
              flex
              items-center
              gap-3
            "
          >

            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-linear-to-r
                from-indigo-600
                to-cyan-500
              "
            >

              <Wallet size={26}/>

            </div>


            <span
              className="
                text-2xl
                font-black
              "
            >
              ExpenseX
            </span>


          </Link>




          <p
            className="
              mt-5
              leading-7
              text-slate-400
            "
          >

            Smart expense tracking platform that helps you
            manage money, create budgets and build better
            financial habits.

          </p>




          {/* Social Icons */}

          <div
            className="
              mt-6
              flex
              gap-3
            "
          >

            {
              [
                
                
              ].map((Icon,index)=>(

                <a
                  key={index}
                  href="#"
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    bg-slate-900
                    text-slate-400
                    transition
                    hover:bg-indigo-600
                    hover:text-white
                  "
                >

                  <Icon size={18}/>

                </a>

              ))
            }

          </div>


        </div>








        {/* Quick Links */}

        <div>

          <h3
            className="
              text-lg
              font-bold
            "
          >
            Quick Links
          </h3>


          <ul
            className="
              mt-5
              space-y-3
            "
          >

            {
              quickLinks.map((link,index)=>(

                <li key={index}>

                  <Link
                    to={link.path}
                    className="
                      text-slate-400
                      transition
                      hover:text-cyan-400
                    "
                  >

                    {link.name}

                  </Link>

                </li>

              ))
            }

          </ul>


        </div>








        {/* Resources */}

        <div>

          <h3
            className="
              text-lg
              font-bold
            "
          >
            Resources
          </h3>


          <ul
            className="
              mt-5
              space-y-3
            "
          >

            {
              resources.map((item,index)=>(

                <li
                  key={index}
                  className="
                    cursor-pointer
                    text-slate-400
                    transition
                    hover:text-cyan-400
                  "
                >

                  {item}

                </li>

              ))
            }

          </ul>


        </div>








        {/* Contact */}

        <div>

          <h3
            className="
              text-lg
              font-bold
            "
          >
            Contact Us
          </h3>



          <div
            className="
              mt-5
              space-y-4
            "
          >


            <div
              className="
                flex
                items-center
                gap-3
                text-slate-400
              "
            >

              <Mail size={18}/>

              support@expensex.com

            </div>




            <div
              className="
                flex
                items-center
                gap-3
                text-slate-400
              "
            >

              <Phone size={18}/>

              +91 98765 43210

            </div>




            <div
              className="
                flex
                items-center
                gap-3
                text-slate-400
              "
            >

              <MapPin size={18}/>

              India

            </div>


          </div>





          {/* Newsletter */}

          <div
            className="
              mt-6
              flex
              overflow-hidden
              rounded-xl
              bg-slate-900
            "
          >

            <input
              type="email"
              placeholder="Your email"
              className="
                w-full
                bg-transparent
                px-4
                text-sm
                outline-none
                placeholder:text-slate-500
              "
            />


            <button
              className="
                bg-indigo-600
                px-4
                transition
                hover:bg-indigo-700
              "
            >

              <ArrowRight size={20}/>

            </button>


          </div>


        </div>



      </div>







      {/* Bottom */}

      <div
        className="
          border-t
          border-slate-800
        "
      >

        <div
          className="
            container
            mx-auto
            flex
            flex-col
            items-center
            justify-between
            gap-4
            px-6
            py-6
            text-sm
            text-slate-500
            md:flex-row
          "
        >

          <p>
            © {new Date().getFullYear()} ExpenseX. All rights reserved.
          </p>


          <div
            className="
              flex
              gap-6
            "
          >

            <span
              className="
                cursor-pointer
                hover:text-white
              "
            >
              Privacy Policy
            </span>


            <span
              className="
                cursor-pointer
                hover:text-white
              "
            >
              Terms & Conditions
            </span>


          </div>


        </div>


      </div>


    </footer>
  );
};


export default Footer;