import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] text-[#1E3A5F] text-center px-4">
      <h2 className="text-6xl md:text-8xl font-extrabold tracking-wide">
        ABR<span className="text-[#0891B2]">I</span>NA
      </h2>

      <div className="mt-6 max-w-2xl bg-white p-6 rounded-xl shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl hover:bg-[#1e3a5f] hover:text-white">
        <p className="text-lg md:text-xl text-gray-600 hover:text-white">
          Abrina is a smart medical app where you enter your body symptoms, and it analyzes them to suggest the possible poison involved, whether common or rare.
          It provides a list of likely toxins along with their typical symptoms and probability.
          The app also gives emergency first-aid tips and guidance on when to seek medical help.
          It is trained using medical and toxicology databases to provide accurate suggestions.
          However, final diagnosis and treatment should always be done by a doctor.
        </p>
      </div>

      <div className="mt-8 flex gap-4">
        <Link to="/about">
          <button className="bg-[#0891B2] text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-[#0E7490] transition duration-300">
            Explore More
          </button>
        </Link>
      </div>
    </div>
  );
}
