import { motion } from "framer-motion";
import { FaAward, FaDownload } from "react-icons/fa";
import Container from "./Container";


const certificates = [
  {
    title: "Software Engineer Internship",
    organization: "PT Alita Praya Mitra",
    year: "2024",
    description:
      "Completed Software Engineer internship focusing on Enterprise Application Development, Warehouse Management System (WMS), ERP, Laravel, PHP, PostgreSQL, Scrum, and Jira.",
    file: "/certificates/alita-certificate.pdf",
  },
  {
    title: "Data Analyst Internship",
    organization: "Vinix7",
    year: "2025",
    description:
      "Completed Data Analyst internship with Exploratory Data Analysis, SQL, Python, Tableau, Looker Studio, and Machine Learning.",
    file: "/certificates/vinix7-certificate.png",
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <Container>

        <h2 className="title">
          Certificates <span className="gradient">& Achievements</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {certificates.map((item, index) => (
            <motion.div
              key={item.title}
              className="card p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <FaAward className="text-5xl text-yellow-400 mb-6" />

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="text-blue-400 mt-2">
                {item.organization}
              </p>

              <p className="text-gray-500">
                {item.year}
              </p>

              <p className="text-gray-400 leading-8 mt-6">
                {item.description}
              </p>

              <a
                href={item.file}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 mt-8 bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition"
              >
                <FaDownload />
                View Certificate
              </a>
            </motion.div>
          ))}

        </div>

      </Container>
    </section>
  );
}