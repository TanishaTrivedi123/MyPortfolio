import React, { useState } from "react";
import { MdDownload } from "react-icons/md";
import { FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="p-3 z-50 top-5 left-1/2 -translate-x-1/2 w-[90%] rounded-full text-[#45001c] flex bg-[#fffed9] justify-between items-center fixed">
        <div className="text-lg font-[Poppins] font-extrabold select-none">
          <h2>
            <Link to="/">&lt;Tanisha.Dev /&gt;</Link>
          </h2>
        </div>
        {/* Nav Links */}
        <div className="hidden lg:flex gap-10 text-lg font-[Inter] font-medium select-none">
          <Link
            className="hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-wavy"
            to="/"
          >
            Home
          </Link>
          <Link
            className="hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-wavy"
            to="/about"
          >
            About
          </Link>
          <Link
            className="hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-wavy"
            to="/skills"
          >
            Skills
          </Link>
          <Link
            className="hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-wavy"
            to="/projects"
          >
            Projects
          </Link>
          <Link
            className="hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-wavy"
            to="/contact"
          >
            Contact
          </Link>
        </div>

        {/* Hamburger */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="block lg:hidden text-2xl cursor-pointer"
        >
          <FaBars />
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-14 left-0 w-full bg-[#fffed9] rounded-2xl flex flex-col items-center gap-4 py-6 text-lg font-[Inter] font-medium">
            <Link
              className="hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-wavy"
              to="/"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              className="hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-wavy"
              to="/about"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              className="hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-wavy"
              to="/skills"
              onClick={() => setIsOpen(false)}
            >
              Skills
            </Link>
            <Link
              className="hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-wavy"
              to="/projects"
              onClick={() => setIsOpen(false)}
            >
              Projects
            </Link>
            <Link
              className="hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-wavy"
              to="/contact"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}

        {/* Download CV (Button laptop only) */}
        <div className="hidden lg:block transition duration-300 ease-in-out hover:scale-90 select-none">
          <a
            href="/Tanisha_Trivedi_Resume.pdf"
            download
            className="flex gap-1 items-center text-sm font-[Inter] font-medium bg-[#45001c] p-2 text-[#fffed9] rounded-lg brightness-200 drop-shadow-sm drop-shadow-[#45001c] cursor-pointer"
          >
            Download CV
            <span>
              <MdDownload className="text-2xl" />
            </span>
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
