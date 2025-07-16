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

// ==== POD COMPONENT ====
function PodCard({ person }) {
    const [hovered, setHovered] = useState(false);
  
    return (
      <motion.div
        layout
        initial={false}
        animate={{
          scale: hovered ? 1 : 1,
          zIndex: hovered ? 30 : 1,
          boxShadow: hovered
            ? "0 8px 40px 0 rgba(111,181,232,0.32)"
            : "0 1px 6px 0 rgba(0,0,0,0.22)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className={`relative bg-gradient-to-br from-[#101b2c] to-[#221a13] rounded-full border-4 border-[#6FB5E8] flex flex-col items-center justify-center w-52 h-52 cursor-pointer shadow-lg hover:scale-105 transition-transform duration-200 overflow-hidden`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* BLAST EFFECT */}
        {hovered && (
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-16 bg-gradient-to-r from-[#6FB5E8]/50 to-[#B66A3D]/40 rounded-full blur-2xl opacity-70 z-[-1]"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1.15, opacity: 1 }}
            exit={{ scale: 1.3, opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
  
        {/* PROFILE PIC + OVERLAY */}
        <div className="relative flex flex-col items-center justify-center w-full h-full">
          <img
            src={person.img}
            alt={person.name}
            className="rounded-full w-24 h-24 object-cover border-2 border-white shadow transition duration-200"
            style={{ filter: hovered ? "brightness(0.7) blur(1px)" : "none" }}
          />
          <div className="mt-2 text-white font-bold text-lg z-10">{person.name}</div>
          <div className="text-xs text-[#B66A3D] z-10">{person.title}</div>
  
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center bg-zinc-900/90 border-2 border-[#B66A3D] rounded-full p-6 z-20"
              >
                <div className="text-white text-[15px] font-semibold mb-1 text-center">
                  {person.bio}
                </div>
                <div className="text-xs text-gray-300 italic text-center">“{person.fun}”</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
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
            <PodCard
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
