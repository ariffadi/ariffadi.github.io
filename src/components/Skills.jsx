import { motion } from "framer-motion";
import Container from "./Container";
import {
  SiPostgresql,
  SiMysql,
  SiJavascript,
  SiBootstrap,
  SiTailwindcss,
} from "react-icons/si";

import {
  FaLaravel,
  FaPhp,
  FaPython,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";

const skills = [
  {
    category: "Backend",
    items: [
      { name: "Laravel", icon: <FaLaravel size={30} /> },
      { name: "PHP", icon: <FaPhp size={30} /> },
      { name: "Python", icon: <FaPython size={30} /> },
      { name: "JavaScript", icon: <SiJavascript size={30} /> },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React", icon: <FaReact size={30} /> },
      { name: "Bootstrap", icon: <SiBootstrap size={30} /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss size={30} /> },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "PostgreSQL", icon: <SiPostgresql size={30} /> },
      { name: "MySQL", icon: <SiMysql size={30} /> },
      { name: "SQL", icon: <FaDatabase size={30} /> },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: <FaGitAlt size={30} /> },
      { name: "GitHub", icon: <FaGithub size={30} /> },
      { name: "Odoo", icon: <FaDatabase size={30} /> },
      { name: "Tableau", icon: <FaDatabase size={30} /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Container>

        <h2 className="title">
          Technical <span className="gradient">Skills</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-8">

          {skills.map((group, index) => (
            <motion.div
              key={group.category}
              className="card p-8"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6">
                {group.category}
              </h3>

              <div className="grid grid-cols-2 gap-4">

                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-4 p-4 rounded-xl bg-slate-800 hover:bg-slate-700 transition"
                  >
                    <div className="text-blue-400">
                      {skill.icon}
                    </div>

                    <span>{skill.name}</span>
                  </div>
                ))}

              </div>
            </motion.div>
          ))}

        </div>

      </Container>
    </section>
  );
}