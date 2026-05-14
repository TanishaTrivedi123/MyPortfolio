import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
  FaJava,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiPostman,
  SiPython,
  SiGreensock,
} from "react-icons/si";

import { TbApi } from "react-icons/tb";

const Skill = () => {
  const skills = [
    { name: "DSA (Java)", icon: <FaJava className="text-[#f89820]" /> },
    { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
    { name: "HTML", icon: <FaHtml5 className="text-[#E34F26]" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-[#1572B6]" /> },
    { name: "JavaScript", icon: <FaJs className="text-[#F7DF1E]" /> },
    { name: "React", icon: <FaReact className="text-[#61DAFB]" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-[#339933]" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-300" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
    { name: "Git", icon: <FaGitAlt className="text-[#F05032]" /> },
    { name: "GitHub", icon: <FaGithub className="text-white" /> },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss className="text-[#06B6D4]" />,
    },
    { name: "Bootstrap", icon: <FaBootstrap className="text-[#7952B3]" /> },

    // 🔥 Newly added
    { name: "REST API", icon: <TbApi className="text-green-400" /> },
    { name: "Postman", icon: <SiPostman className="text-[#FF6C37]" /> },
    { name: "GSAP", icon: <SiGreensock className="text-[#88CE02]" /> },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[url('/bg-image.jpg')] bg-cover bg-center"></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative select-none z-10 h-full overflow-y-auto pt-28">
        {/* Heading */}
        <div className="max-w-6xl mx-auto mb-12 text-center px-6 md:px-16">
          <h2 className="font-[Poppins] font-bold text-3xl md:text-5xl text-[#fffed9]">
            My Skills
          </h2>
          <p className="font-[Inter] text-sm md:text-base text-[#fffed9]/70 mt-3">
            Technologies and tools I work with
          </p>
        </div>

        {/* Skills Grid */}
        <div className="max-w-6xl mx-auto px-6 md:px-16 pb-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-[#fffed9] hover:scale-105 transition duration-300"
            >
              {/* Icon */}
              <div className="text-4xl mb-3">{skill.icon}</div>

              {/* Name */}
              <p className="font-[Inter] text-sm text-center">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skill;
