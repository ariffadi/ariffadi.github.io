import { motion } from "framer-motion";
import {
  FaLaravel,
  FaPhp,
  FaPython,
  FaDatabase,
  FaGithub,
} from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="section">

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >

        <h2 className="title">
          About <span className="gradient">Me</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-14">

          <div>

            <p className="text-gray-300 text-lg leading-9">

              I am an Informatics Engineering student at Institut Teknologi
              Nasional Bandung with experience as a Software Engineer and Data
              Analyst through the MSIB internship program.

              <br /><br />

              I enjoy building enterprise applications, ERP systems,
              inventory management, queue systems, and data-driven
              applications using Laravel, Odoo, PostgreSQL, Python,
              and modern web technologies.

              <br /><br />

              I always enjoy learning new technologies and solving
              real-world business problems through software.

            </p>

          </div>

          <div className="grid grid-cols-2 gap-6">

            <div className="card p-6">

              <FaLaravel
                className="text-5xl text-red-500 mb-4"
              />

              <h3 className="text-xl font-bold">

                Laravel

              </h3>

              <p className="text-gray-400 mt-2">

                Enterprise Web Development

              </p>

            </div>

            <div className="card p-6">

              <FaPhp
                className="text-5xl text-indigo-400 mb-4"
              />

              <h3 className="text-xl font-bold">

                PHP

              </h3>

              <p className="text-gray-400 mt-2">

                Backend Development

              </p>

            </div>

            <div className="card p-6">

              <FaPython
                className="text-5xl text-yellow-400 mb-4"
              />

              <h3 className="text-xl font-bold">

                Python

              </h3>

              <p className="text-gray-400 mt-2">

                Data Analysis & AI

              </p>

            </div>

            <div className="card p-6">

              <FaDatabase
                className="text-5xl text-green-400 mb-4"
              />

              <h3 className="text-xl font-bold">

                PostgreSQL

              </h3>

              <p className="text-gray-400 mt-2">

                Database Design

              </p>

            </div>

          </div>

        </div>

        <div className="grid md:grid-cols-4 gap-6 mt-16">

          <div className="card p-6 text-center">

            <h2 className="text-4xl font-bold text-blue-400">

              2024

            </h2>

            <p className="mt-3 text-gray-400">

              PT Alita Praya Mitra

            </p>

          </div>

          <div className="card p-6 text-center">

            <h2 className="text-4xl font-bold text-blue-400">

              2025

            </h2>

            <p className="mt-3 text-gray-400">

              Vinix7

            </p>

          </div>

          <div className="card p-6 text-center">

            <h2 className="text-4xl font-bold text-blue-400">

              20+

            </h2>

            <p className="mt-3 text-gray-400">

              Personal Projects

            </p>

          </div>

          <div className="card p-6 text-center">

            <FaGithub
              className="text-4xl mx-auto mb-3 text-white"
            />

            <p className="text-gray-400">

              Open Source

            </p>

          </div>

        </div>

      </motion.div>

    </section>
  );
}