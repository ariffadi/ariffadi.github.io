import { motion } from "framer-motion";
import { FaGithub, FaArrowRight } from "react-icons/fa";
import Container from "./Container";


const projects = [
  {
    title: "Klinik Tech Solution",
    description:
      "Clinic Management Information System for patient registration, medical records, scheduling, and administration.",
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    github: "https://github.com/ariffadi/Klinik-Tech-Solution",
  },
  {
    title: "AI Financial App",
    description:
      "AI-powered financial analysis application with dashboard, reporting, and prediction features.",
    tech: ["Python", "Machine Learning", "SQL"],
    github: "https://github.com/ariffadi/AI-Financial-App",
  },
  {
    title: "Enterprise Queue",
    description:
      "Enterprise queue management system with reporting and dashboard.",
    tech: ["Laravel", "PostgreSQL", "REST API"],
    github: "https://github.com/ariffadi/Enterprise-Queue",
  },
  {
    title: "Library Management (Odoo)",
    description:
      "Library Management module built with Odoo ERP and PostgreSQL.",
    tech: ["Odoo", "Python", "PostgreSQL"],
    github: "https://github.com/ariffadi/Library-Management",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <Container>

        <h2 className="title">
          Featured <span className="gradient">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-8 block hover:scale-[1.02] transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <FaGithub className="text-5xl text-blue-500 mb-6" />

              <h3 className="text-2xl font-bold">
                {project.title}
              </h3>

              <p className="text-gray-400 mt-4 leading-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between mt-8">

                <span className="text-blue-400 flex items-center gap-2 font-semibold">
                  View Repository
                  <FaArrowRight />
                </span>

              </div>
            </motion.a>
          ))}

        </div>

      </Container>
    </section>
  );
}