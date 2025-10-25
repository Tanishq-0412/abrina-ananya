import React from "react";
import xyz from "../assets/xyz.webp";
import abc from "../assets/xyz.webp";
import  def from "../assets/xyz.webp";

export default function About() {
  const experts = [
    {
      title: "Police Expert",
      desc: "Our police expert has years of experience in crime scene investigation, analyzing clues, and guiding the first response to toxic incidents.",
      img: xyz,
      imgLeft: false,
    },
    {
      title: "Postmortem Expert",
      desc: "The postmortem expert specializes in identifying poisons and toxins in the body, providing crucial insights for rare and common cases.",
      img: abc,
      imgLeft: true,
    },
    {
      title: "Forensic Expert",
      desc: "Our forensic expert combines scientific techniques with toxicology knowledge to uncover evidence and support accurate diagnosis.",
      img: def,
      imgLeft: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E3A5F] px-4 py-12">
      <h1 className="text-5xl md:text-6xl font-bold text-center mb-16">About Abrina Experts</h1>

      <div className="max-w-6xl mx-auto space-y-16">
        {experts.map((expert, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center md:justify-between gap-8 ${
              expert.imgLeft ? "md:flex-row-reverse" : ""
            }`}
          >
            <img
              src={expert.img}
              alt={expert.title}
              className="w-full md:w-1/3 rounded-xl shadow-lg"
            />
            <div className="md:w-2/3">
              <h2 className="text-3xl font-semibold mb-4">{expert.title}</h2>
              <p className="text-lg text-gray-700">{expert.desc}</p>
            </div>
          </div>
        ))}
      </div>

      
    </div>
  );
}
