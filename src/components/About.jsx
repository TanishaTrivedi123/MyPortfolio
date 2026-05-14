import React from "react";

const About = () => {
  const cards = [
    {
      title: "Innovixus Co-Lead",
      desc: "As Co-Lead of the Innovixus Club, I led initiatives, coordinated with teams, and contributed to building an active tech community by organizing events, workshops, and collaborative activities.",
      img: "/aboutimage6.jpeg",
    },
    {
      title: "Full Stack Developer",
      desc: "I develop responsive and scalable web applications using the MERN stack, focusing on clean UI, efficient backend logic, API integration, and solving real-world problems.",
      img: "/aboutimage2.jpeg",
    },
    {
      title: "Hackathon Organizer",
      desc: "Organized a national-level hackathon, handling planning, team coordination, and execution, while ensuring a smooth and engaging experience for participants.",
      img: "/aboutimage3.jpeg",
    },
    {
      title: "Workshop Instructor",
      desc: "Conducted multiple workshops in my college, where I taught full stack development concepts, guided students in hands-on sessions, and helped them build practical projects.",
      img: "/aboutimage1.jpeg",
    },
    {
      title: "Event Management",
      desc: "Managed various college events, handling team collaboration, coordination, and execution, while ensuring smooth communication and timely delivery.",
      img: "/aboutimage4.jpeg",
    },
    {
      title: "Team Collaboration & Leadership",
      desc: "Worked closely with teams in organizing events and projects, improving communication, leadership, and problem-solving skills in real-world scenarios.",
      img: "/aboutimage5.jpeg",
    },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background (fixed) */}
      <div className="absolute inset-0 bg-[url('/bg-image.jpg')] bg-cover bg-center"></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Scrollable Content */}
      <div className="relative select-none z-10 h-full overflow-y-auto no-scrollbar pt-28">
        {/* Heading */}
        <div className="max-w-6xl mx-auto mb-12 text-center px-6 md:px-16">
          <h2 className="font-[Poppins] font-bold text-3xl md:text-5xl text-[#fffed9]">
            About Me
          </h2>
          <p className="font-[Inter] text-sm md:text-base text-[#fffed9]/70 mt-3">
            A quick overview of my experience and involvement
          </p>
        </div>

        {/* Cards */}
        <div className="max-w-6xl mx-auto px-6 md:px-16 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 text-[#fffed9] hover:scale-105 transition duration-300"
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full pointer-events-none h-52 object-cover rounded-xl mb-4"
              />

              <h3 className="font-[Poppins] font-medium text-lg mb-2">
                {card.title}
              </h3>

              <p className="font-[Inter] text-sm text-[#fffed9]/80 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
