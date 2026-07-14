import { motion } from "framer-motion";
import {
  Wallet,
  ShieldCheck,
  TrendingUp,
  Users,
  DollarSign,
  Target,
  Sparkles,
  BarChart3,
  ArrowRight,

} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "10K+",
    subtitle: "Active Users",
    icon: Users,
  },
  {
    title: "₹50M+",
    subtitle: "Money Managed",
    icon: DollarSign,
  },
  {
    title: "99.9%",
    subtitle: "Secure",
    icon: ShieldCheck,
  },
  {
    title: "24/7",
    subtitle: "Support",
    icon: Sparkles,
  },
];

const About = () => {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden">

        <div className="absolute inset-0">

          <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[120px]" />

          <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-cyan-500/20 blur-[120px]" />

        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
            className="text-center"
          >

            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 dark:bg-slate-800 px-5 py-2 text-blue-600 dark:text-cyan-400 font-semibold">

              <Wallet size={18} />

              About Expenzo

            </div>

            <h1 className="mt-8 text-5xl md:text-7xl font-black leading-tight">

              <span className="bg-linear-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent">

                Smart Expense

              </span>

              <br />

              <span className="dark:text-white">

                Tracking Simplified

              </span>

            </h1>

            <p className="mt-8 max-w-3xl mx-auto text-lg text-slate-600 dark:text-slate-300 leading-8">

              Expenzo helps individuals manage their income,
              expenses, budgets, savings, and financial goals
              using a beautiful dashboard with powerful analytics.
              Every transaction is secure, organized, and easy to
              understand.

            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">

              <button className="rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 px-8 py-4 font-bold text-white shadow-xl hover:scale-105 transition">

                Get Started

              </button>

              <button className="rounded-2xl border-2 border-blue-500 px-8 py-4 font-bold text-blue-600 dark:text-cyan-400 hover:bg-blue-50 dark:hover:bg-slate-800 transition">

                Learn More

              </button>

            </div>

          </motion.div>

        </div>

      </section>

      {/* ================= STATS ================= */}

      <section className="max-w-7xl mx-auto px-6">

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">

          {stats.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * .1 }}
                viewport={{ once: true }}
                className="rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl border border-slate-100 dark:border-slate-800"
              >

                <div className="h-16 w-16 rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white">

                  <Icon size={30} />

                </div>

                <h2 className="mt-6 text-4xl font-black dark:text-white">

                  {item.title}

                </h2>

                <p className="mt-2 text-slate-500">

                  {item.subtitle}

                </p>

              </motion.div>

            );

          })}

        </div>

      </section>

      {/* ================= ABOUT ================= */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <div className="inline-flex rounded-full bg-cyan-100 dark:bg-slate-800 px-5 py-2 text-cyan-600 dark:text-cyan-400 font-semibold">

              Who We Are

            </div>

            <h2 className="mt-6 text-5xl font-black leading-tight dark:text-white">

              More Than Just
              <span className="text-blue-600"> Expense Tracking</span>

            </h2>

            <p className="mt-8 text-lg leading-8 text-slate-600 dark:text-slate-300">

              Expenzo is designed to simplify financial management
              for everyone. Whether you're a student, freelancer,
              business owner, or working professional, Expenzo
              provides the tools needed to control spending,
              monitor income, create budgets, and achieve financial
              freedom.

            </p>

            <div className="mt-10 space-y-5">

              <div className="flex gap-4">

                <Target className="text-blue-600" />

                <div>

                  <h3 className="font-bold text-xl dark:text-white">

                    Our Mission

                  </h3>

                  <p className="text-slate-500 mt-1">

                    Make personal finance simple, intelligent,
                    and accessible for everyone.

                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <TrendingUp className="text-green-600" />

                <div>

                  <h3 className="font-bold text-xl dark:text-white">

                    Our Vision

                  </h3>

                  <p className="text-slate-500 mt-1">

                    Empower millions of people to build wealth
                    through smarter financial decisions.

                  </p>

                </div>

              </div>

            </div>

          </motion.div>


                    {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >

            <div className="absolute -top-10 -left-10 h-44 w-44 rounded-full bg-blue-500/20 blur-3xl"></div>

            <div className="absolute -bottom-10 -right-10 h-52 w-52 rounded-full bg-cyan-500/20 blur-3xl"></div>

            <div className="relative rounded-[35px] bg-linear-to-br from-blue-600 via-cyan-500 to-indigo-600 p-8 shadow-2xl">

              <div className="rounded-3xl bg-white/10 backdrop-blur-lg p-8">

                <div className="grid grid-cols-2 gap-5">

                  <div className="rounded-2xl bg-white/10 p-6 text-white">

                    <Wallet size={38} />

                    <h3 className="mt-4 text-3xl font-black">
                      ₹1.2L
                    </h3>

                    <p className="mt-2 text-white/70">
                      Monthly Savings
                    </p>

                  </div>

                  <div className="rounded-2xl bg-white/10 p-6 text-white">

                    <TrendingUp size={38} />

                    <h3 className="mt-4 text-3xl font-black">
                      +28%
                    </h3>

                    <p className="mt-2 text-white/70">
                      Financial Growth
                    </p>

                  </div>

                  <div className="col-span-2 rounded-2xl bg-white/10 p-6 text-white">

                    <BarChart3 size={40} />

                    <h3 className="mt-5 text-2xl font-bold">

                      Smart Analytics

                    </h3>

                    <p className="mt-3 leading-7 text-white/80">

                      Interactive reports, charts and AI-powered
                      financial insights help you understand
                      where your money goes every month.

                    </p>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* ================= FEATURES ================= */}

      <section className="bg-white dark:bg-slate-900 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <span className="rounded-full bg-blue-100 dark:bg-slate-800 px-5 py-2 font-semibold text-blue-600 dark:text-cyan-400">

              Powerful Features

            </span>

            <h2 className="mt-6 text-5xl font-black dark:text-white">

              Everything You Need

            </h2>

            <p className="mt-5 max-w-3xl mx-auto text-lg text-slate-500">

              Expenzo provides modern tools to simplify your
              financial life and improve your spending habits.

            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {[
              {
                icon: Wallet,
                title: "Income Management",
                text: "Track salary, business income, freelancing and every earning source easily."
              },
              {
                icon: BarChart3,
                title: "Visual Analytics",
                text: "Interactive charts make understanding expenses quick and effortless."
              },
              {
                icon: ShieldCheck,
                title: "Secure Data",
                text: "JWT Authentication and protected APIs keep your financial data safe."
              },
              {
                icon: Target,
                title: "Budget Planning",
                text: "Create budgets and stay within your monthly spending limits."
              },
              {
                icon: TrendingUp,
                title: "Financial Goals",
                text: "Set savings goals and monitor your progress every day."
              },
              {
                icon: Sparkles,
                title: "Modern Dashboard",
                text: "Beautiful UI with dark mode and responsive layouts for every device."
              }
            ].map((feature, index) => {

              const Icon = feature.icon;

              return (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * .08 }}
                  viewport={{ once: true }}
                  className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
                >

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 text-white">

                    <Icon size={30} />

                  </div>

                  <h3 className="mt-6 text-2xl font-bold dark:text-white">

                    {feature.title}

                  </h3>

                  <p className="mt-4 leading-7 text-slate-500">

                    {feature.text}

                  </p>

                </motion.div>

              );

            })}

          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="text-center">

          <h2 className="text-5xl font-black dark:text-white">

            Why Choose Expenzo?

          </h2>

          <p className="mt-5 text-slate-500 max-w-3xl mx-auto">

            Built with modern technology and designed to make
            personal finance simple, secure and enjoyable.

          </p>

        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">

          {[
            "Easy-to-use interface with beautiful design.",
            "Track income, expenses and budgets in one place.",
            "Interactive analytics & financial reports.",
            "Secure authentication with protected APIs.",
            "Responsive across desktop, tablet and mobile.",
            "Fast performance using React & Node.js."
          ].map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-5 rounded-3xl bg-white dark:bg-slate-900 p-6 shadow-lg"
            >

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 text-white">

                <ArrowRight />

              </div>

              <p className="text-lg font-medium dark:text-white">

                {item}

              </p>

            </motion.div>

          ))}

        </div>

      </section>

            {/* ================= DEVELOPER ================= */}

      <section className="bg-white dark:bg-slate-900 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >

              <span className="rounded-full bg-blue-100 dark:bg-slate-800 px-5 py-2 font-semibold text-blue-600 dark:text-cyan-400">

                Meet The Developer

              </span>

              <h2 className="mt-6 text-5xl font-black dark:text-white">

                Crafted with ❤️ by Passion

              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-500">

                Expenzo is built using modern technologies like
                React, Node.js, Express and MongoDB with a focus
                on speed, security and beautiful user experience.

              </p>

              <div className="mt-10 grid grid-cols-2 gap-5">

                <div className="rounded-3xl bg-slate-100 dark:bg-slate-950 p-6">

                  <h3 className="text-4xl font-black text-blue-600">

                    React

                  </h3>

                  <p className="mt-2 text-slate-500">

                    Frontend

                  </p>

                </div>

                <div className="rounded-3xl bg-slate-100 dark:bg-slate-950 p-6">

                  <h3 className="text-4xl font-black text-cyan-600">

                    Node

                  </h3>

                  <p className="mt-2 text-slate-500">

                    Backend

                  </p>

                </div>

              </div>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: .9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >

              <div className="absolute inset-0 rounded-[40px] bg-linear-to-r from-blue-600 to-cyan-500 blur-3xl opacity-25"></div>

              <div className="relative rounded-[40px] bg-linear-to-br from-blue-600 via-cyan-500 to-indigo-600 p-10 text-white shadow-2xl">

                <Sparkles size={50} />

                <h3 className="mt-8 text-3xl font-black">

                  Beautiful UI + Powerful Backend

                </h3>

                <p className="mt-5 text-white/80 leading-8">

                  Every screen is carefully designed to give
                  users an amazing experience while managing
                  their personal finances.

                </p>

              </div>

            </motion.div>

          </div>

        </div>

      </section>



      {/* ================= CTA ================= */}

      <section className="py-24">

        <div className="max-w-6xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[40px] bg-linear-to-r from-blue-600 via-cyan-500 to-indigo-600 p-14 text-center text-white shadow-2xl"
          >

            <h2 className="text-5xl font-black">

              Ready To Take Control
              Of Your Money?

            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg text-white/90">

              Join thousands of users managing their finances
              smarter with Expenzo.

            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">

              <Link
                to="/dashboard"
                className="rounded-2xl bg-white px-8 py-4 font-bold text-blue-600 transition hover:scale-105"
              >

                Get Started

              </Link>

              <Link
                to="/contact"
                className="rounded-2xl border-2 border-white px-8 py-4 font-bold transition hover:bg-white hover:text-blue-600"
              >

                Contact Us

              </Link>

            </div>

          </motion.div>

        </div>

      </section>



      {/* ================= FOOTER ================= */}

      <footer className="bg-slate-950 py-12">

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">

          <div>

            <h2 className="text-3xl font-black bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">

              Expenzo

            </h2>

            <p className="mt-3 text-slate-400">

              Smart Expense Tracker for everyone.

            </p>

          </div>

          <div className="flex gap-8 text-slate-400">

            <Link to="/">
              Home
            </Link>

            <Link to="/dashboard">
              Dashboard
            </Link>

            <Link to="/about">
              About
            </Link>

            <Link to="/profile">
              Profile
            </Link>

          </div>

          <p className="text-slate-500 text-center">

            © {new Date().getFullYear()} Expenzo.
            All Rights Reserved.

          </p>

        </div>

      </footer>

    </main>

  );

};

export default About;