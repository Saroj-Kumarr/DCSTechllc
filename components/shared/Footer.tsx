import Link from "next/link";
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1B4082] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
          {/* About Us Section */}
          <div className="md:col-span-2">
            <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 relative">
              <span className="border-l-4 border-orange-500 pl-3 md:pl-4">
                ABOUT US
              </span>
            </h3>
            <p className="mb-4 md:mb-6 leading-relaxed text-sm md:text-base text-gray-200">
              DCSTechllc was founded by a group of high-tech entrepreneurs
              passionate about raising the bar for IT staffing standards. Stem
              Sol began as an information technology staffing firm and later
              developed to become a full- fledged IT services and solutions
              provider.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="bg-[#3b5998] p-2 rounded hover:bg-opacity-80 transition"
                aria-label="Facebook"
              >
                <FaFacebookF className="w-3 h-3 md:w-4 md:h-4" />
              </a>
              <a
                href="#"
                className="bg-[#1da1f2] p-2 rounded hover:bg-opacity-80 transition"
                aria-label="Twitter"
              >
                <FaTwitter className="w-3 h-3 md:w-4 md:h-4" />
              </a>
              <a
                href="#"
                className="bg-[#ff0000] p-2 rounded hover:bg-opacity-80 transition"
                aria-label="YouTube"
              >
                <FaYoutube className="w-3 h-3 md:w-4 md:h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 relative">
              <span className="border-l-4 border-orange-500 pl-3 md:pl-4">
                QUICK LINKS
              </span>
            </h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-gray-200 hover:text-white transition flex items-center text-sm md:text-base"
                >
                  <span className="mr-2">›</span>Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-200 hover:text-white transition flex items-center text-sm md:text-base"
                >
                  <span className="mr-2">›</span>About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-200 hover:text-white transition flex items-center text-sm md:text-base"
                >
                  <span className="mr-2">›</span>Services
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="text-gray-200 hover:text-white transition flex items-center text-sm md:text-base"
                >
                  <span className="mr-2">›</span>Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/career"
                  className="text-gray-200 hover:text-white transition flex items-center text-sm md:text-base"
                >
                  <span className="mr-2">›</span>Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-200 hover:text-white transition flex items-center text-sm md:text-base"
                >
                  <span className="mr-2">›</span>Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Get In Touch Section */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 relative">
              <span className="border-l-4 border-orange-500 pl-3 md:pl-4">
                GET IN TOUCH
              </span>
            </h3>
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="w-3 h-3 md:w-4 md:h-4 text-white mt-1 flex-shrink-0" />
                <div className="text-gray-200 text-sm md:text-base">
                  <p>201 E Academy St, Fuquay Varina, North Carolina, 27526</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="w-3 h-3 md:w-4 md:h-4 text-white flex-shrink-0" />
                <a
                  href="mailto:dj@stemsolllc.com"
                  className="text-gray-200 hover:text-white transition text-sm md:text-base break-all"
                >
                  dj@stemsolllc.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="w-3 h-3 md:w-4 md:h-4 text-white flex-shrink-0" />
                <a
                  href="tel:+19104038482"
                  className="text-gray-200 hover:text-white transition text-sm md:text-base"
                >
                  +1 910-403-8482
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-black py-3 md:py-4">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-gray-400 text-xs md:text-sm">
            Copyright © 2025 DCSTechllc. All rights reserved.
          </p>
          <p className="text-gray-400 text-xs md:text-sm mt-1 md:mt-0">
            Designed by SlashMonk
          </p>
        </div>
      </div>
    </footer>
  );
}
