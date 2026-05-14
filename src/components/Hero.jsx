import React from "react";
import { MdDownload } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[url('/bg-image.jpg')] bg-cover bg-center z-10"></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* content section */}
      <div className="absolute select-none inset-0 flex items-center justify-center z-20">
        <div className="w-[90%] h-[85%] mb-5 lg:h-[80%] text-[#fffed9] bg-[white]/5 backdrop-blur-xs rounded-2xl mt-24 flex flex-col lg:flex-row">
          {/* Image (TOP in mobile) */}
          <div className="w-full lg:w-1/2 px-6 pt-3 lg:pt-0 flex justify-center items-center order-1 lg:order-2">
            <img
              className="w-50 h-50 pointer-events-none object-cover object-top rounded-full lg:w-full lg:h-full"
              src="/myimage.png"
              alt="myimage"
            />
          </div>

          {/* Text */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center p-6 gap-5 lg:gap-6 text-wrap items-center text-center lg:items-start lg:text-left order-2 lg:order-1">
            <button className="bg-[#fffed9] text-[#45001c] p-3 w-fit rounded-full font-[Inter] font-bold cursor-default">
              Hi There !
            </button>

            <h1 className="text-3xl lg:text-5xl font-[Poppins] font-bold">
              I'm Tanisha Trivedi
            </h1>

            <h2 className="text-xl lg:text-3xl font-[Inter] font-medium">
              Full Stack Developer / MERN Stack Developer
            </h2>

            <p className="text-white/80 font-[Inter] text-sm leading-relaxed line-clamp-2 lg:line-clamp-none">
              I am a MERN Stack Developer with experience in building responsive
              and scalable web applications. I work with React for dynamic UI
              development and Node.js/Express for backend services, focusing on
              clean code, API integration, and performance optimization.
            </p>

            <div className="block lg:hidden transition duration-300 ease-in-out hover:scale-90 select-none mt-2">
              <a
                href="/Tanisha_Trivedi_Resume.pdf"
                download
                className="flex gap-1 items-center justify-center text-sm font-[Inter] font-medium bg-[#45001c] px-4 py-2 text-[#fffed9] rounded-lg brightness-200 drop-shadow-sm drop-shadow-[#45001c] cursor-pointer"
              >
                Download CV
                <span>
                  <MdDownload className="text-xl" />
                </span>
              </a>
            </div>

            {/* social media icons */}
            <div className="hidden lg:flex flex-row text-3xl lg:text-4xl gap-5">
              <a
                href="https://github.com/TanishaTrivedi123"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/tanisha-trivedi/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition duration-300"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
