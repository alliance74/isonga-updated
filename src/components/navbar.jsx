
import React, { useState } from "react";
import { Moon, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Trending News", path: "/trending" },
    { name: "Gallery", path: "/gallery" },
    { name: "Bootcamp", path: "/bootcamp" },
    { name: "About us", path: "/about" },
  ];

  return (
    <div className="  top-0 left-0 w-full  bg-[#007bff] h-28 flex items-center justify-between relative px-4 ">
      {/* Left: Logo */}
      <div className="text-white font-bold text-3xl flex ml-3 items-center gap-0 leading-none">
        <img src="/images/isong.png" alt="logo" className="h-16" />
      </div>

      {/* Right: Desktop Nav */}
      <div className="hidden lg:flex relative h-full top-8 w-3/4 items-center justify-between ml-auto">
        <div className="absolute -left-4 top-7 h-14 w-8 bg-white transform -skew-x-[30deg] rounded-bl-xl" />
        <div className="bg-white top-0 w-full h-14 flex items-center justify-between px-6 overflow-hidden">
          <div className="flex gap-8 ml-64 space-x-6 text-sm text-black items-center pl-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold border-b-2 border-black"
                    : "hover:text-[#007bff]"
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
          <button className="text-black">
            <Moon size={18} />
          </button>
        </div>
      </div>

      {/* Hamburger Menu (mobile) */}
      <div className="lg:hidden mr-3 z-50">
        <button onClick={toggleMenu} className="text-white">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-24 right-4 w-[85%] bg-white rounded-xl shadow-lg z-40 py-4 px-6 transition-all duration-300">
          <div className="flex flex-col gap-4 text-black text-sm">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold border-b border-[#007bff] pb-1"
                    : "hover:text-[#007bff]"
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
          <div className="flex justify-end mt-4">
            <button className="text-black">
              <Moon size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
