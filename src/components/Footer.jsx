import React from "react";

const Footer = () => {
  return (
    <div className="w-full select-none py-2 text-center bg-[black] border-t border-[#45001c]/20">
      <p className="font-[Inter] text-sm text-[#fffed9] tracking-wide">
        © {new Date().getFullYear()} Tanisha Trivedi
      </p>
    </div>
  );
};

export default Footer;
