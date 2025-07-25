import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const execTeam = [
  {
    name: "Jack Korzen",
    title: "President",
    img: "/team/alex.png",
    fun: "to be added",
    bio: "Mr. Prezzy",
  },
  {
    name: "Nishant Palasamudram",
    title: "Head of Engineering",
    img: "/team/priya.png",
    fun: "to be added",
    bio: "Leads all engineering and technical innovation.",
  },
  {
    name: "Carlos Hinojosa",
    title: "Co-Head of Business",
    img: "/team/priya.png",
    fun: "to be added",
    bio: "Leads all business and fundraising",
  },
  {
    name: "Janavi Kolpekwar",
    title: "Co-Head of Business",
    img: "/team/priya.png",
    fun: "to be added",
    bio: "Leads all business and fundraising",
  },
  {
    name: "Fatima Younus",
    title: "Head of Research",
    img: "/team/priya.png",
    fun: "to be added",
    bio: "Leads all research and development",
  },
];

const engLeads = [
  {
    name: "Brennen Hong",
    title: "EM Systems Lead",
    img: "/team/jordan.png",
    fun: "to be added",
    bio: "",
  },
  {
    name: "Neha Ramachandran",
    title: "Levitation Lead",
    img: "/team/jordan.png",
    fun: "to be added",
    bio: "",
  },
  {
    name: "Iris Nguyen",
    title: "Fluids Lead",
    img: "/team/jordan.png",
    fun: "to be added",
    bio: "",
  },
  {
    name: "Kevin Huang",
    title: "Propulsion Lead",
    img: "/team/jordan.png",
    fun: "to be added",
    bio: "",
  },
  
];

const bizLeads = [
  {
    name: "Tre Fischer",
    title: "Procurement Lead",
    img: "/team/morgan.png",
    fun: "to be added",
    bio: "",
  },
  {
    name: "Sarai Sepulveda",
    title: "Media Lead",
    img: "/team/morgan.png",
    fun: "to be added",
    bio: "",
  },
  {
    name: "Pranav Tonpe",
    title: "Analytics Lead",
    img: "/team/morgan.png",
    fun: "to be added",
    bio: "",
  },
  {
    name: "Isabella Del Prado",
    title: "Internal Dev Lead",
    img: "/team/morgan.png",
    fun: "to be added",
    bio: "",
  },
  {
    name: "Karthik Pelleti",
    title: "Fundraising Lead",
    img: "/team/morgan.png",
    fun: "to be added",
    bio: "",
  },
];

function LeaderCard({ person }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={person.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      layout
      initial={false}
      animate={{
        scale: hovered ? 1.02 : 1,
        boxShadow: hovered
          ? "0 12px 32px rgba(111,181,232,0.25)"
          : "0 4px 12px rgba(0,0,0,0.2)",
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="group bg-gradient-to-br from-[#182335]/60 to-[#2a211b]/60 rounded-xl overflow-hidden border border-[#6FB5E8]/20 w-72 h-[360px] cursor-pointer transition-all duration-200"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Section */}
      <div className="w-full h-[65%] overflow-hidden">
        <img
          src={person.img}
          alt={person.name}
          className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
          style={{ filter: hovered ? "brightness(0.85)" : "none" }}
        />
      </div>

      {/* Text Section */}
      <div className="px-4 py-4 text-center">
        <div className="text-white text-lg font-bold">{person.name}</div>
        <div className="text-[#B66A3D] text-sm font-medium mt-1">{person.title}</div>
        <div className="text-white/80 text-sm mt-2">{person.major}</div>
        <div className="text-white/60 text-sm">{person.year}</div>
      </div>
    </motion.a>
  );
}


// ==== TEAM SECTION WITH TRACK ====
const Section = ({ title, people }) => {
    return (
      <section className="mb-24">
        <h2 className="font-heading text-3xl text-white/90 mb-8 text-center tracking-wide">
          {title}
        </h2>
        <div className="relative flex flex-wrap gap-12 justify-center items-center py-16">
          {/* --- TRACK LINE --- */}
          <svg
            className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-10 pointer-events-none z-0"
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            style={{ filter: 'drop-shadow(0 0 12px #6FB5E8cc)' }}
          >
            <defs>
              <linearGradient id="tubeGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6FB5E8" />
                <stop offset="100%" stopColor="#B66A3D" />
              </linearGradient>
            </defs>
            <rect
              x="40"
              y="16"
              width="920"
              height="8"
              rx="4"
              fill="url(#tubeGradient)"
              className="animate-pulse"
              opacity={0.7}
            />
          </svg>
          {/* --- PODS --- */}
          {people.map((person, idx) => (
            <LeaderCard
              key={idx}
              person={person}
              // no active/onClick needed now!
            />
          ))}
        </div>
      </section>
    );
  };
  
export default function Leadership() {
  return (
    <div className="bg-black min-h-screen py-20 px-4 font-heading">
      <h1 className="text-5xl font-heading text-center mb-16 text-white tracking-tight">
        Meet the Team
      </h1>
      <Section title="Executive Team" people={execTeam} />
      <Section title="Engineering Leads" people={engLeads} />
      <Section title="Business Leads" people={bizLeads} />
    </div>
  );
}
