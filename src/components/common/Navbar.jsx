import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Custom navlink styles for desktop menu
  const navLinkClass = ({ isActive }) =>
    `relative inline-block px-1 text-lg transition-colors duration-300 ${
      isActive ? "text-red-600 font-bold" : "text-black" // Changed text color to black
    } hover:text-red-600 hover:after:content-[''] hover:after:block hover:after:w-full hover:after:h-[2px] hover:after:bg-red-600 hover:after:mt-1`;

  // Custom navlink styles for mobile menu
  const mobileNavLinkClass = ({ isActive }) =>
    `block py-2 ${
      isActive ? "text-red-600 font-bold" : "text-black" // Changed text color to black
    } hover:text-red-600 transition-colors duration-300`;

  return (
    // ✅ Change navbar background to a gray shade
    <nav className="bg-gray-200 fixed top-0 left-0 w-full shadow-md z-50">
      <div className="container mx-auto px-4 flex justify-between items-center py-5">
        {/* Logo and Name */}
        <div className="flex items-center text-black">
          <img
            src="/Images/logo.jpg"
            alt="Hotel Krishna Logo"
            className="w-16 h-16 mr-3 rounded-xl"
          />
          {/* Gradient text bigger */}
          <span className="text-2xl font-bold bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
            Hotel Krishna
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-grow justify-center">
          <div className="space-x-10">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/menu" className={navLinkClass}>
              Menu
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact Us
            </NavLink>
            <NavLink to="/career" className={navLinkClass}>
              Career
            </NavLink>
          </div>
        </div>

        {/* Mobile Menu Button - dark red and hover effect */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            // ✅ Change hamburger icon to dark red and add hover effect
            className="text-red-700 transition-colors duration-300 hover:text-red-900 focus:outline-none"
          >
            <FaBars className="w-7 h-7" />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-gray-200 text-black px-4 pt-2 pb-4 space-y-2 shadow-md">
          <NavLink
            to="/"
            className={mobileNavLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={mobileNavLinkClass}
            onClick={() => setIsOpen(false)}
          >
            About Us
          </NavLink>
          <NavLink
            to="/menu"
            className={mobileNavLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Menu
          </NavLink>
          <NavLink
            to="/contact"
            className={mobileNavLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </NavLink>
          <NavLink
            to="/career"
            className={mobileNavLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Career
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
