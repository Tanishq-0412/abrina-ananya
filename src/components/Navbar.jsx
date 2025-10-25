import React from "react";
import logo from "../assets/logo.jpeg";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-[#1E3A5F] text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo + Brand */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Logo"
            className="w-12 h-12 object-cover rounded-full border-2 border-[#0891B2]"
          />
        <Link to="/"> <h1 className="text-2xl font-semibold tracking-wide text-white">
            ABR<span className="text-[#0891B2]">I</span>NA
          </h1></Link> 
        </div>

        {/* Navigation Links */}
        <nav>
          <ul className="flex space-x-8 text-lg font-medium">
            <li>
              <Link
                to="/"
                className="hover:text-[#0891B2] transition duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-[#0891B2] transition duration-300"
              >
                About
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
