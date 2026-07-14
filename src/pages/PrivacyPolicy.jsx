import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Database,
  Eye,
  UserCheck,
  FileText,
  CheckCircle2,
} from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden">

        <div className="absolute inset-0">

          <div className="absolute -top-24 left-10 h-80 w-80 rounded-full bg-blue-500/20 blur-[120px]" />

          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[130px]" />

        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
            className="text-center"
          >

            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 dark:bg-slate-800 px-5 py-2 text-blue-600 dark:text-cyan-400 font-semibold">

              <ShieldCheck size={18} />

              Privacy Policy

            </div>

            <h1 className="mt-8 text-5xl md:text-7xl font-black">

              <span className="bg-linear-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent">

                Your Privacy

              </span>

              <br />

              <span className="dark:text-white">

                Matters To Us

              </span>

            </h1>

            <p className="mt-8 max-w-3xl mx-auto text-lg leading-8 text-slate-600 dark:text-slate-300">

              At <strong>Expenzo</strong>, protecting your personal
              information is our highest priority. This Privacy
              Policy explains what information we collect, how
              we use it, and how we keep it secure.

            </p>

          </motion.div>

        </div>

      </section>

      {/* ================= INTRO ================= */}

      <section className="max-w-7xl mx-auto px-6 pb-20">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[35px] bg-white dark:bg-slate-900 shadow-xl p-10"
        >

          <div className="flex items-center gap-4">

            <div className="h-16 w-16 rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white">

              <FileText size={32} />

            </div>

            <div>

              <h2 className="text-3xl font-black dark:text-white">

                Introduction

              </h2>

              <p className="text-slate-500 mt-2">

                Effective Date: January 2026

              </p>

            </div>

          </div>

          <p className="mt-8 text-lg leading-8 text-slate-600 dark:text-slate-300">

            Expenzo is committed to protecting your privacy and
            ensuring your personal financial information remains
            safe. By using our application, you agree to the
            collection and use of information according to this
            Privacy Policy.

          </p>

          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">

            We only collect information necessary to provide
            better services, improve user experience, maintain
            account security, and comply with legal obligations.

          </p>

        </motion.div>

      </section>

      {/* ================= INFORMATION WE COLLECT ================= */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="text-center">

          <h2 className="text-5xl font-black dark:text-white">

            Information We Collect

          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-slate-500">

            To provide the best financial management experience,
            Expenzo collects only the information required for
            your account and application functionality.

          </p>

        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl"
          >

            <div className="flex items-center gap-4">

              <Database className="text-blue-600" size={35} />

              <h3 className="text-2xl font-black dark:text-white">

                Personal Information

              </h3>

            </div>

            <ul className="mt-8 space-y-5">

              {[
                "Full Name",
                "Email Address",
                "Profile Information",
                "Account Preferences",
                "Login Credentials (Encrypted)"
              ].map((item, index) => (

                <li
                  key={index}
                  className="flex items-center gap-3 text-slate-600 dark:text-slate-300"
                >

                  <CheckCircle2
                    size={20}
                    className="text-green-500"
                  />

                  {item}

                </li>

              ))}

            </ul>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl"
          >

            <div className="flex items-center gap-4">

              <Eye
                className="text-cyan-500"
                size={35}
              />

              <h3 className="text-2xl font-black dark:text-white">

                Usage Information

              </h3>

            </div>

            <ul className="mt-8 space-y-5">

              {[
                "Income Records",
                "Expense Records",
                "Budget Information",
                "Financial Goals",
                "Device & Browser Information"
              ].map((item, index) => (

                <li
                  key={index}
                  className="flex items-center gap-3 text-slate-600 dark:text-slate-300"
                >

                  <CheckCircle2
                    size={20}
                    className="text-green-500"
                  />

                  {item}

                </li>

              ))}

            </ul>

          </motion.div>

        </div>

      </section>

            {/* ================= HOW WE USE INFORMATION ================= */}

      <section className="bg-white dark:bg-slate-900 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <h2 className="text-5xl font-black dark:text-white">

              How We Use Your Information

            </h2>

            <p className="mt-5 max-w-3xl mx-auto text-slate-500">

              We use your information only to provide better
              financial services and improve your experience.

            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {[
              {
                icon: UserCheck,
                title: "Account Management",
                text: "Create, verify and manage your account securely."
              },
              {
                icon: Database,
                title: "Expense Tracking",
                text: "Store and organize your income, expenses and budgets."
              },
              {
                icon: ShieldCheck,
                title: "Security",
                text: "Detect suspicious activity and protect your account."
              },
              {
                icon: Eye,
                title: "Analytics",
                text: "Generate charts, reports and financial insights."
              },
              {
                icon: Lock,
                title: "Authentication",
                text: "Secure login with encrypted authentication."
              },
              {
                icon: FileText,
                title: "Support",
                text: "Respond to your questions and improve customer support."
              }
            ].map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * .08 }}
                  viewport={{ once: true }}
                  className="rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 hover:-translate-y-2 hover:shadow-2xl transition-all"
                >

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 text-white">

                    <Icon size={30} />

                  </div>

                  <h3 className="mt-6 text-2xl font-bold dark:text-white">

                    {item.title}

                  </h3>

                  <p className="mt-4 leading-7 text-slate-500">

                    {item.text}

                  </p>

                </motion.div>

              );

            })}

          </div>

        </div>

      </section>



      {/* ================= COOKIES ================= */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[35px] bg-linear-to-r from-blue-600 via-cyan-500 to-indigo-600 p-10 text-white shadow-2xl"
        >

          <h2 className="text-4xl font-black">

            Cookies Policy

          </h2>

          <p className="mt-6 text-lg leading-8 text-white/90">

            Expenzo uses cookies and similar technologies to
            remember your preferences, improve performance,
            provide personalized experiences and enhance
            application security.

          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {[
              "Remember Login Session",
              "Improve Performance",
              "Personalized Experience"
            ].map((item, index) => (

              <div
                key={index}
                className="rounded-2xl bg-white/10 backdrop-blur-md p-6"
              >

                <CheckCircle2 />

                <p className="mt-4 font-semibold">

                  {item}

                </p>

              </div>

            ))}

          </div>

        </motion.div>

      </section>



      {/* ================= DATA SECURITY ================= */}

      <section className="bg-white dark:bg-slate-900 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >

              <div className="flex items-center gap-4">

                <Lock
                  size={42}
                  className="text-blue-600"
                />

                <h2 className="text-5xl font-black dark:text-white">

                  Data Security

                </h2>

              </div>

              <p className="mt-8 text-lg leading-8 text-slate-600 dark:text-slate-300">

                We protect your information using modern
                encryption, secure authentication, protected
                APIs and industry-standard security practices.

              </p>

              <ul className="mt-10 space-y-5">

                {[
                  "Encrypted Passwords",
                  "JWT Authentication",
                  "Protected API Routes",
                  "Secure Database Storage",
                  "HTTPS Communication"
                ].map((item, index) => (

                  <li
                    key={index}
                    className="flex items-center gap-3 dark:text-white"
                  >

                    <CheckCircle2 className="text-green-500" />

                    {item}

                  </li>

                ))}

              </ul>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: .9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-[35px] bg-linear-to-br from-blue-600 via-cyan-500 to-indigo-600 p-10 text-white shadow-2xl"
            >

              <ShieldCheck size={65} />

              <h3 className="mt-8 text-3xl font-black">

                Your Financial Data
                Is Protected

              </h3>

              <p className="mt-6 leading-8 text-white/85">

                We continuously improve our infrastructure to
                keep your financial information secure against
                unauthorized access, loss and misuse.

              </p>

            </motion.div>

          </div>

        </div>

      </section>



      {/* ================= THIRD PARTY ================= */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="text-center">

          <h2 className="text-5xl font-black dark:text-white">

            Third-Party Services

          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-slate-500">

            Expenzo may use trusted third-party services to
            improve functionality while maintaining user privacy.

          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {[
            "Authentication Services",
            "Cloud Database",
            "Analytics & Performance"
          ].map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * .08 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl text-center"
            >

              <ShieldCheck
                size={45}
                className="mx-auto text-blue-600"
              />

              <h3 className="mt-6 text-2xl font-bold dark:text-white">

                {item}

              </h3>

              <p className="mt-4 leading-7 text-slate-500">

                We only work with trusted providers that follow
                modern security and privacy standards.

              </p>

            </motion.div>

          ))}

        </div>

      </section>

            {/* ================= USER RIGHTS ================= */}

      <section className="bg-white dark:bg-slate-900 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <h2 className="text-5xl font-black dark:text-white">

              Your Rights

            </h2>

            <p className="mt-5 max-w-3xl mx-auto text-slate-500">

              As an Expenzo user, you have complete control over
              your personal information.

            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {[
              {
                title: "Access",
                desc: "View all your personal information anytime."
              },
              {
                title: "Update",
                desc: "Edit your account and profile details."
              },
              {
                title: "Delete",
                desc: "Request deletion of your account and data."
              },
              {
                title: "Export",
                desc: "Download your financial information."
              }
            ].map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * .08 }}
                viewport={{ once: true }}
                className="rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 shadow-lg hover:-translate-y-2 transition-all"
              >

                <UserCheck
                  size={40}
                  className="text-blue-600"
                />

                <h3 className="mt-6 text-2xl font-bold dark:text-white">

                  {item.title}

                </h3>

                <p className="mt-4 text-slate-500 leading-7">

                  {item.desc}

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>



      {/* ================= POLICY UPDATES ================= */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[35px] bg-linear-to-r from-indigo-600 via-blue-600 to-cyan-500 p-10 text-white shadow-2xl"
        >

          <h2 className="text-4xl font-black">

            Updates To This Policy

          </h2>

          <p className="mt-6 text-lg leading-8 text-white/90">

            Expenzo may update this Privacy Policy from time to
            time to reflect new features, security improvements,
            legal requirements, or service enhancements.

          </p>

          <p className="mt-6 text-white/80">

            Whenever changes are made, the updated version will
            be available on this page with a revised effective
            date.

          </p>

        </motion.div>

      </section>



      {/* ================= CONTACT ================= */}

      <section className="bg-white dark:bg-slate-900 py-24">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <motion.div
            initial={{ opacity: 0, scale: .95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-[40px] bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-12 shadow-xl"
          >

            <ShieldCheck
              size={65}
              className="mx-auto text-blue-600"
            />

            <h2 className="mt-8 text-5xl font-black dark:text-white">

              Contact Us

            </h2>

            <p className="mt-6 text-lg text-slate-500 leading-8">

              If you have questions regarding this Privacy Policy,
              your personal information, or data protection,
              please contact us.

            </p>

            <div className="mt-10 space-y-4 text-lg">

              <p className="dark:text-white">

                📧 support@expenzo.com

              </p>

              <p className="dark:text-white">

                🌐 www.expenzo.com

              </p>

              <p className="dark:text-white">

                📍 India

              </p>

            </div>

          </motion.div>

        </div>

      </section>



      {/* ================= FOOTER CTA ================= */}

      <section className="py-24">

        <div className="max-w-6xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[40px] bg-linear-to-r from-blue-600 via-cyan-500 to-indigo-600 p-14 text-center text-white shadow-2xl"
          >

            <h2 className="text-5xl font-black">

              Your Trust Is Our Priority

            </h2>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-white/90">

              Expenzo is committed to protecting your financial
              information with industry-standard security and
              complete transparency.

            </p>

          </motion.div>

        </div>

      </section>



      {/* ================= FOOTER ================= */}

      <footer className="bg-slate-950 py-10">

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">

          <div>

            <h2 className="text-3xl font-black bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">

              Expenzo

            </h2>

            <p className="mt-2 text-slate-400">

              Smart Expense Tracker

            </p>

          </div>

          <div className="flex gap-8 text-slate-400">

            <a href="/">Home</a>

            <a href="/about">About</a>

            <a href="/privacy-policy">Privacy Policy</a>

            <a href="/contact">Contact</a>

          </div>

          <p className="text-slate-500">

            © {new Date().getFullYear()} Expenzo.
            All Rights Reserved.

          </p>

        </div>

      </footer>

    </main>

  );
};

export default PrivacyPolicy;