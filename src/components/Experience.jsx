import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const experiences = [
  {
    company: "PT Alita Praya Mitra",
    position: "Software Engineer Intern",
    period: "2024",
    description:
      "Developed enterprise applications using Laravel, PHP, PostgreSQL, GitHub, Scrum, and Jira. Contributed to Warehouse Management System (WMS) and ERP projects while collaborating in an Agile development team.",
    skills: [
      "Laravel",
      "PHP",
      "PostgreSQL",
      "GitHub",
      "Jira",
      "Scrum",
      "ERP",
      "WMS",
    ],
  },
  {
    company: "Vinix7",
    position: "Data Analyst Intern",
    period: "2025",
    description:
      "Performed data cleaning, exploratory data analysis, dashboard development, and machine learning using Python, SQL, Tableau, and Looker Studio to generate business insights.",
    skills: [
      "Python",
      "SQL",
      "EDA",
      "Machine Learning",
      "Tableau",
      "Looker Studio",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="max-w-5xl mx-auto">

        <h2 className="title">
          Work <span className="gradient">Experience</span>
        </h2>

        <div className="relative border-l-2 border-blue-600 ml-5">

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="mb-14 ml-10 relative"
            >
              <div className="absolute -left-[58px] bg-blue-600 p-3 rounded-full">
                <FaBriefcase />
              </div>

              <div className="card p-8">
                <span className="text-blue-400 font-semibold">
                  {exp.period}
                </span>

                <h3 className="text-2xl font-bold mt-2">
                  {exp.position}
                </h3>

                <h4 className="text-lg text-gray-300 mt-1">
                  {exp.company}
                </h4>

                <p className="text-gray-400 mt-5 leading-8">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-6">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full bg-blue-600/20 border border-blue-500 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}