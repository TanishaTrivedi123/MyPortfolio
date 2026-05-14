import React from "react";

const Contact = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[url('/bg-image.jpg')] bg-cover bg-center"></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative select-none z-10 h-full flex items-center justify-center px-6">
        {/* Glass Card */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 md:p-12 text-center max-w-lg w-full">
          {/* Heading */}
          <h2 className="font-[Poppins] font-bold text-3xl md:text-4xl text-[#fffed9] mb-4">
            Contact Me
          </h2>

          {/* Subtext */}
          <p className="font-[Inter] text-sm md:text-base text-[#fffed9]/70 mb-6">
            Feel free to reach out via email
          </p>

          {/* Email Box */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <a
              href="mailto:your-email@example.com"
              className="font-[Inter] text-[#fffed9] text-sm md:text-base hover:underline"
            >
              tanisha6704@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
