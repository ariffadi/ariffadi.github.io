import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8 mt-20">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">

        <div>
          <h2 className="text-xl font-bold">
            <span className="gradient">Arif</span> Fadi Maolana
          </h2>
          <p className="text-gray-400 mt-2">
            Software Engineer • Data Analyst
          </p>
        </div>

        <div className="flex gap-5 text-2xl">
          <a
            href="https://github.com/ariffadi"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/ariffadi"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>
        </div>

      </div>

      <p className="text-center text-gray-500 mt-8 text-sm">
        © {new Date().getFullYear()} Arif Fadi Maolana. All Rights Reserved.
      </p>
    </footer>
  );
}