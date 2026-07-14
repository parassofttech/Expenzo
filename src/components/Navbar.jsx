import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Wallet,
  LayoutDashboard,
  ReceiptText,
  PiggyBank,
  BarChart3,
  Target,
  Settings,
  Menu,
  X,
  Bell,
  Search,
  Moon,
  Sun,
  UserCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../assets/logo_expenzo.png"

const navLinks = [
  {
    name: "Home",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Income",
    path: "/income",
    icon: ReceiptText,
  },
  {
    name: "Expenses",
    path: "/expenses",
    icon: ReceiptText,
  },
  {
    name: "Budget",
    path: "/budget",
    icon: PiggyBank,
  },
  {
    name: "Goals",
    path: "/goals",
    icon: Target,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: BarChart3,
  },
  {
    name: "Statistics",
    path: "/statistics",
    icon: BarChart3,
  },
  {
    name: "About",
    path: "/about",
    icon: BarChart3,
  },
  {
    name: "Privacy Policy",
    path: "/privacy-policy",
    icon: BarChart3,
  },

];

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [user, setUser] = useState(null);

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );
  const navigate = useNavigate()


  useEffect(() => {
    const updateUser = () => {
      const token = localStorage.getItem("token");
      const name = localStorage.getItem("name");

      if (token) {
        setUser({
          name: name || "User",
        });
      } else {
        setUser(null);
      }
    };

    updateUser();

    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("name");

    localStorage.removeItem("user", JSON.stringify(user));
    setMobileMenu(false)
    navigate("/login")
  }
  const handleLogin =()=>{
    setMobileMenu(false)
    navigate("/login")
  }

  return (
    <div className="w-full  ">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">

        <div className="w-full px-6 lg:px-10">

          <div className="flex h-20 w-full items-center justify-between">

            {/* Logo */}

            <Link
              to="/dashboard"
              className="flex items-center gap-3 group"
            >
              <img src={Logo} alt=""
              className="h-12 w-12 " />

              <div>
                <h1 className="font-extrabold text-2xl bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  Expenzo
                </h1>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Smart Expense Tracker
                </p>
              </div>
            </Link>

            {/* Desktop Menu */}

            <nav className="hidden lg:flex items-center md:gap-1 lg:gap-3  ">

              {navLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex justify-between items-center gap-1 px-2 py-2.5 rounded-xl font-medium transition-all duration-300
                      ${isActive
                        ? "bg-linear-to-r from-indigo-600 to-cyan-500 text-white shadow-lg"
                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`
                    }
                  >

                    {item.name}
                  </NavLink>
                );
              })}

              <div className="hidden md:flex items-center gap-3">
                {user ? (
                  <>
                    {user.userPhoto ? (



                      <button onClick={() => navigate('/profile')}>
                        <img
                          src={user.userPhoto}
                          alt={user.name || "User"}
                          className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-50"
                          loading="lazy"

                          fetchPriority="low"
                        />
                      </button>
                    ) : (

                      <button onClick={() => navigate('/profile')}>
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm tracking-wider uppercase ring-2 ring-blue-50 shadow-sm">
                          {(user.name || user.userName || "U").charAt(0)}
                        </div>
                      </button>
                    )}


                  </>
                ) : (
                  <Link
                    to="/login"
                    className="px-5 py-2 rounded-full bg-linear-to-r from-cyan-500 to-purple-600 text-white font-semibold hover:scale-105 transition"
                  >
                    Login
                  </Link>
                )}
              </div>

              <div className="hidden lg:flex items-center gap-2 ">



                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="h-11 w-11 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center hover:scale-105 transition"
                >
                  {darkMode ? (
                    <Sun size={20} className="text-yellow-400" />
                  ) : (
                    <Moon size={20} />
                  )}
                </button>

                {/* Notification */}

                {/* <button className="relative h-11 w-11 rounded-xl bg-slate-100 dark:text-white dark:bg-slate-900 flex items-center justify-center hover:scale-105 transition">

                  <Bell size={20} />

                  <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>

                </button> */}

                {/* Settings */}

                <Link
                  to="/settings"
                  className="h-11 w-11 rounded-xl bg-slate-100 dark:text-white dark:bg-slate-900 flex items-center justify-center hover:scale-105 transition"
                >
                  <Settings size={20} />
                </Link>

                {/* Profile */}


              </div>
            </nav>

            {/* Right Side */}

            <div className="flex absolute right-20  lg:hidden items-center gap-2">
              

             
              <div className="lg:hidden  items-center gap-3">
                {user ? (
                  <>
                    {user.userPhoto ? (



                      <button onClick={() => navigate('/profile')}>
                        <img
                          src={user.userPhoto}
                          alt={user.name || "User"}
                          className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-50"
                          

                        />
                      </button>
                    ) : (

                      <button onClick={() => navigate('/profile')}>
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm tracking-wider uppercase ring-2 ring-blue-50 shadow-sm">
                          {(user.name || user.userName || "U").charAt(0)}
                        </div>
                      </button>
                    )}


                  </>
                ) : (
                  <Link
                 
                    to="/login"
                    className="px-5 py-2 rounded-full bg-linear-to-r from-cyan-500 to-purple-600 text-white font-semibold hover:scale-105 transition"
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>


            {/* Mobile Button */}

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden h-8 sm:h-11 w-7 sm:w-11  rounded-xl bg-slate-100 dark:text-white dark:bg-slate-900 flex items-center justify-center"
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>

          </div>
        </div>

      </header>

      {/* Mobile Menu */}

      <button>

        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: .3 }}
            className="fixed  top-20 left-0 right-0 bg-white dark:text-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 z-40 lg:hidden"

          // className="fixed  top-20 left-0 right-0 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 z-40 lg:hidden"
          >
            <div className="p-6 space-y-3">



              {navLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenu(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl transition
                      ${isActive
                        ? "bg-linear-to-r from-indigo-600 to-cyan-500 text-white"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`
                    }
                  >
                    <Icon size={19} />
                    {item.name}
                  </NavLink>
                );
              })}

             

             <div
                onClick={() => setDarkMode(!darkMode)}
                className=" h-11 w-40  rounded-xl p-3 bg-slate-100 dark:bg-slate-700 flex items-center justify-center hover:scale-105 transition "
              >
                {darkMode ? (
                  <Sun size={20} className="text-yellow-400  " />
                ) : (
                  <Moon size={20} />
                  
                )}
               <span className="flex  "> Dark /Light mode</span>
              </div>
            <div className="relative  h-11 w-30 rounded-xl bg-slate-100 dark:text-white dark:bg-slate-900 flex p-3 hover:scale-105 transition">

                <Bell size={20} />

                <span className="">Setting</span>

              </div>

              {/* Settings */}

              <Link
                onClick={() => setMobileMenu(false)}
                to="/settings"
                className=" h-11 w-30   rounded-xl bg-slate-100 dark:text-white dark:bg-slate-900 flex p-3 hover:scale-105 transition"
              >
                <Settings size={20} />
                <span className="">Setting</span>
              </Link>


              <div className=" sm:w-[40%]">
                {user ? (
                  <>
                    <Link
                      to="/profile"
                      onClick={() => setMobileMenu(false)}
                      className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 border border-white/10 hover:bg-white/20 transition"
                    >
                      <div className="w-10 h-10 rounded-full bg-linear-to-r from-cyan-500 to-purple-600 flex items-center justify-center text-white font-bold">
                        {user.name.charAt(0).toUpperCase()}
                      </div>

                      <span className="text-gray-800 font-medium">
                        {user.name}
                      </span>
                    </Link>

                    <div
                      onClick={handleLogout}
                      className="w-full py-3 rounded-xl bg-red-500 text-white font-bold"
                    >
                      Logout
                    </div>
                  </>
                ) : (
                  <div

                    onClick={handleLogin}
                    className="px-5 py-2 rounded-full bg-linear-to-r from-cyan-500 to-purple-600 text-white font-semibold hover:scale-105 transition"
                  >
                    Login
                  </div>
                )}

              </div>



            </div>
          </motion.div>
        )}

      </button>
    </div>
  );
}

export default Navbar;