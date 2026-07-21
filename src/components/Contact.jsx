import { motion } from "framer-motion";
import Container from "./Container";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

const contacts = [
  {
    title: "Email",
    value: "ariffadimaolana@gmail.com", // Ganti jika berbeda
    link: "mailto:ariffadimaolana@gmail.com",
    icon: <FaEnvelope size={28} />,
  },
  {
    title: "GitHub",
    value: "github.com/ariffadi",
    link: "https://github.com/ariffadi",
    icon: <FaGithub size={28} />,
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/in/ariffadi", // Ganti dengan URL LinkedIn Anda
    link: "https://linkedin.com/in/ariffadi",
    icon: <FaLinkedin size={28} />,
  },
  {
    title: "WhatsApp",
    value: "Chat via WhatsApp", // Ganti nomor
    link: "https://wa.me/6281234567890",
    icon: <FaWhatsapp size={28} />,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <Container>

        <h2 className="title">
          Get In <span className="gradient">Touch</span>
        </h2>

        <p className="text-gray-400 text-lg max-w-2xl mb-12">
          I'm always open to discussing internship opportunities,
          software engineering roles, freelance projects,
          or collaborations. Feel free to reach out through any of the
          platforms below.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {contacts.map((contact, index) => (
            <motion.a
              key={contact.title}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-6 flex items-center gap-6 hover:scale-[1.02] transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="text-blue-400">
                {contact.icon}
              </div>

              <div>
                <h3 className="font-bold text-xl">
                  {contact.title}
                </h3>

                <p className="text-gray-400">
                  {contact.value}
                </p>
              </div>
            </motion.a>
          ))}

        </div>

      </Container>
    </section>
  );
}