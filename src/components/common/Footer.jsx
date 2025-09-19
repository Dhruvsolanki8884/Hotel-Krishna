import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaGoogle,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-gray-600 pb-8 mb-4">
          {/* Section 1: Hotel Info */}
          <div>
            <div className="flex items-center mb-4">
              <img
                src="/Images/logo.jpg"
                alt="Hotel Krishna Logo"
                className="w-16 h-16 mr-2 rounded-2xl"
              />
              <span className="text-2xl font-bold text-white">
                Hotel Krishna
              </span>
            </div>

            <p className="font-bold text-white">Opening Hours:</p>
            <p className="flex items-center font-semibold mt-1">
              <span className="mr-2">⏰</span> Open Daily: 10:00 AM – 11:50 PM
            </p>
          </div>

          {/* Section 2: Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
            <ul>
              {["Home", "About Us", "Menu", "Contact Us", "Career"].map(
                (link, idx) => (
                  <li key={idx} className="mb-2">
                    <a
                      href="#"
                      className="hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Section 3: Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Contact Info</h3>
            <p className="flex items-center mb-2">
              <FaMapMarkerAlt className="mr-3 text-red-500" />
              <span>
                Hotel Krishna
                <br />
                SOMNATH, DIV HIGH WAY, VILL, Sonariya, Veraval, Gujarat 362265
              </span>
            </p>
            <p className="flex items-center mb-2">
              <FaPhoneAlt className="mr-3 text-green-500" />
              <span>
                +91 7575898884
                <br />
                +91 7575898884
              </span>
            </p>
            <p className="flex items-center mb-4">
              <FaEnvelope className="mr-3 text-blue-400" />
              <span>solankidhruv@gmail.com</span>
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 text-2xl">
              <a
                href="#"
                className="hover:scale-110 transition-transform"
                aria-label="Facebook"
              >
                <FaFacebook className="text-blue-600" />
              </a>
              <a
                href="#"
                className="hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <FaInstagram className="text-pink-500" />
              </a>
              <a
                href="#"
                className="hover:scale-110 transition-transform"
                aria-label="Twitter"
              >
                <FaTwitter className="text-sky-400" />
              </a>
              <a
                href="#"
                className="hover:scale-110 transition-transform"
                aria-label="YouTube"
              >
                <FaYoutube className="text-red-600" />
              </a>
              <a
                href="#"
                className="hover:scale-110 transition-transform"
                aria-label="Google"
              >
                <FaGoogle className="text-green-500" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="text-center text-sm text-gray-300">
          © {new Date().getFullYear()} Hotel Krishna. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
