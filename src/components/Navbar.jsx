import { FaGithub } from "react-icons/fa";

import { HiOutlineMenuAlt3 } from "react-icons/hi";

import { useState } from "react";

export default function Navbar(){

const [menu,setMenu]=useState(false);

return(

<nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#020617]/70 border-b border-slate-800">

<div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

<h1 className="text-2xl font-bold">

<span className="gradient">

Arif

</span>

Fadi

</h1>

<ul className="hidden md:flex gap-8 text-gray-300">

<li><a href="#home">Home</a></li>

<li><a href="#about">About</a></li>

<li><a href="#experience">Experience</a></li>

<li><a href="#projects">Projects</a></li>

<li><a href="#skills">Skills</a></li>

<li><a href="#contact">Contact</a></li>

</ul>

<div className="hidden md:flex">

<a

href="https://github.com/ariffadi"

target="_blank"

className="bg-primary px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-700 transition"

>

<FaGithub/>

GitHub

</a>

</div>

<div

className="md:hidden text-3xl"

onClick={()=>setMenu(!menu)}

>

<HiOutlineMenuAlt3/>

</div>

</div>

{

menu&&(

<div className="md:hidden bg-slate-900 px-8 pb-5">

<a href="#home" className="block py-2">Home</a>

<a href="#about" className="block py-2">About</a>

<a href="#experience" className="block py-2">Experience</a>

<a href="#projects" className="block py-2">Projects</a>

<a href="#skills" className="block py-2">Skills</a>

<a href="#contact" className="block py-2">Contact</a>

</div>

)

}

</nav>

)

}