import React from "react";

const Project = () => {
  const majorProjects = [
    {
      title: "AI Chatbot & Coding IDE for Placement Preparation",
      desc: "AI-powered platform with coding IDE and structured DSA practice to simulate real interview experience.",
      stack: ["React", "Node.js", "MongoDB", "JWT", "Judge0 API", "Grok API"],
      img: "/projectimage1.png",
      github: "https://github.com/TanishaTrivedi123/Asymptotic2",
      live: "https://asymptotic2.onrender.com",
    },
    {
      title: "Event & Registration Management System",
      desc: "Centralized platform to create, manage, and track events and student registrations efficiently.",
      stack: ["React", "Node.js", "MongoDB", "Cloudinary", "multer"],
      img: "/projectimage2.png",
      github: "https://github.com/TanishaTrivedi123/Innovixus_Website",
      live: "https://innovixus-frontend.onrender.com",
    },
    {
      title: "Video Editor & Thumbnail Designer Portfolio",
      desc: "Media-rich portfolio platform for creators to showcase and manage their work with ease.",
      stack: ["React", "Node.js", "MongoDB", "Cloudinary", "multer"],
      img: "/projectimage3.png",
      github: "https://github.com/TanishaTrivedi123/Client_Portfolio",
      live: "https://antrivxsoon-portfolio.onrender.com",
    },
  ];

  const funProjects = [
    {
      title: "Random Joke",
      desc: "Random joke generator using public API integration.",
      stack: ["React", "TailwindCSS", "Joke API"],
      img: "/projectimage5.png",
      github: "https://github.com/TanishaTrivedi123/Random-Joke",
      live: "https://random-joke-14qh.onrender.com",
    },
    {
      title: "To-Do App",
      desc: "Simple task management application with CRUD operations.",
      stack: ["React", "Redux", "nodejs", "mongodb"],
      img: "/projectimage6.png",
      github: "https://github.com/TanishaTrivedi123/Todo-Task",
      live: "https://todo-task-2bgz.onrender.com",
    },
    {
      title: "Dice Game",
      desc: "A simple dice game built with JavaScript for quick interactive gameplay.",
      stack: ["React", "TailwindCSS"],
      img: "/projectimage4.png",
      github: "https://github.com/TanishaTrivedi123/Dice-Game",
      live: "https://dice-game-i2d2.onrender.com",
    },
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
            My Projects
          </h2>
          <p className="font-[Inter] text-sm md:text-base text-[#fffed9]/70 mt-3">
            Some of my work and experiments
          </p>
        </div>

        {/* 🔥 Major Projects */}
        <div className="max-w-6xl mx-auto px-6 md:px-16 mb-16">
          <h2 className="font-[Poppins] text-2xl text-[#fffed9] mb-6">
            Major Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {majorProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:scale-105 transition duration-300"
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full pointer-events-none h-56 object-cover"
                />

                <div className="p-5 text-[#fffed9]">
                  <h3 className="font-[Poppins] text-medium font-semibold mb-2">
                    {project.title}
                  </h3>

                  <p className="font-[Inter] text-sm text-[#fffed9]/80 leading-relaxed mb-3">
                    {project.desc}
                  </p>

                  {/* 🔥 Tech Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs font-[Inter] px-3 py-1 rounded-full border border-white/20 bg-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center font-[Inter] text-sm border border-white/20 rounded-lg py-2 hover:bg-white/10 transition"
                    >
                      GitHub
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center font-[Inter] text-sm bg-[#fffed9] text-black rounded-lg py-2 hover:opacity-90 transition"
                    >
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 🎯 Fun Projects */}
        <div className="max-w-6xl mx-auto px-6 md:px-16 pb-10">
          <h2 className="font-poppins text-2xl text-[#fffed9] mb-6">
            Fun Projects
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {funProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:scale-105 transition duration-300"
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full pointer-events-none h-48 object-cover"
                />

                <div className="p-5 text-[#fffed9]">
                  <h3 className="font-[Poppins] text-medium font-semibold mb-2">
                    {project.title}
                  </h3>

                  <p className="font-[Inter] text-sm text-[#fffed9]/80 leading-relaxed mb-3">
                    {project.desc}
                  </p>

                  {/* 🔥 Tech Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs font-[Inter] px-3 py-1 rounded-full border border-white/20 bg-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center font-[Inter] text-sm border border-white/20 rounded-lg py-2 hover:bg-white/10 transition"
                    >
                      GitHub
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center font-[Inter] text-sm bg-[#fffed9] text-black rounded-lg py-2 hover:opacity-90 transition"
                    >
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;
