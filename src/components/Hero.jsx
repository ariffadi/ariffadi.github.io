import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaDownload } from "react-icons/fa";

import profile from "../assets/profil.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-8"
    >
      <div className="max-w-7xl mx-auto grid grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-blue-400 text-xl mb-3">
            Hello 👋 I'm
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Arif
            <span className="gradient"> Fadi </span>
            Maolana
          </h1>

          <div className="text-xl sm:text-2xl lg:text-3x">

            <TypeAnimation
              sequence={[
                "Software Engineer",
                2000,
                "Full Stack Developer",
                2000,
                "Laravel Developer",
                2000,
                "Odoo ERP Developer",
                2000,
                "Data Analyst",
                2000,
              ]}
              wrapper="span"
              repeat={Infinity}
            />

          </div>

          <p className="mt-6 text-base sm:text-lg text-gray-400 leading-8">

            Passionate Software Engineer with experience building
            enterprise web applications, ERP solutions,
            warehouse management systems,
            and data-driven applications using Laravel,
            PHP, PostgreSQL, Odoo, Python and modern technologies.

          </p>

          <div className="flex flex-col sm:flex-row gap-4">

            <a
              href="#projects"
              className="bg-primary px-8 py-4 rounded-xl font-semibold hover:text-blue-400 transition"
            >
              View Projects
            </a>

            <a
              href="/cv.pdf"
              className="border border-blue-500 px-8 py-4 rounded-xl flex gap-3 items-center hover:text-blue-400 transition"
            >
              <FaDownload />
              Download CV
            </a>

            <a
              href="https://github.com/ariffadi"
              target="_blank"
              className="border border-gray-700 px-8 py-4 rounded-xl flex gap-3 items-center hover:text-blue-400 transition"
            >
              <FaGithub />
              GitHub
            </a>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <div className="card p-6 text-center">

              <h2 className="text-4xl font-bold text-blue-400">
                2+
              </h2>

              <p className="mt-2 text-gray-400">
                Internships
              </p>

            </div>

            <div className="card p-6 text-center">

              <h2 className="text-4xl font-bold text-blue-400">
                20+
              </h2>

              <p className="mt-2 text-gray-400">
                Projects
              </p>

            </div>

            <div className="card p-6 text-center">

              <h2 className="text-4xl font-bold text-blue-400">
                10+
              </h2>

              <p className="mt-2 text-gray-400">
                Technologies
              </p>

            </div>

            <div className="card p-6 text-center">

              <h2 className="text-4xl font-bold text-blue-400">
                4
              </h2>

              <p className="mt-2 text-gray-400">
                Featured Apps
              </p>

            </div>

          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <img
            src={profile}
            alt="profile"
            className="w-64 sm:w-72 md:w-80 lg:w-[420px] rounded-full border-4 border-blue-500 shadow-2xl"
          />

        </motion.div>

      </div>
    </section>
  );
}