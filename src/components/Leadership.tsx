import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HyperloopTrack } from "./HyperloopTrack";
import jack from "../gallery/jack-headshot.jpg";
import carlos from "../gallery/carlos-headshot.jpg";
import nishant from "../gallery/nishant-headshot.jpg";
// import priya from "../gallery/priya-headshot.jpg";
import janavi from "../gallery/janavi-headshot.jpg";
import fatima from "../gallery/fatima-headshot.jpg";
// import brennen from "../gallery/brennen-headshot.jpg";
import neha from "../gallery/neha-headshot.jpg";
import iris from "../gallery/iris-headshot.jpg";
import isabella from "../gallery/isabella-headshot.jpg";
import karthik from "../gallery/karthik-headshot.jpg";
import sarai from "../gallery/sarai-headshot.jpg";
import tre from "../gallery/tre-headshot.jpg";
import pranav from "../gallery/pranav-headshot.jpg";
import aaron from "../gallery/aaron-headshot.jpg";
import anneke from "../gallery/anneke-headshot.jpg";
import diya from "../gallery/diya-headshot.jpg";
import cooper from "../gallery/cooper-headshot.jpg";
import pete from "../gallery/pete-headshot.jpg";
import surabhi from "../gallery/surabhi-headshot.jpg";
import terry from "../gallery/terry-headshot.jpg";
import brennen from "../gallery/brennen-headshot.jpg";
import kevin from "../gallery/kevin-headshot.jpg";



const execTeam = [
  {
    name: "Jack Korzen",
    title: "President",
    major: "Electrical and Computer Engineering",
    year: "Junior",
    img: jack,
    fun: "to be added",
    bio: "Mr. Prezzy",
  },
  {
    name: "Nishant Palasamudram",
    title: "Head of Engineering",
    major: "Electrical and Computer Engineering",
    year: "Junior",
    img: nishant,
    fun: "to be added",
    bio: "Leads all engineering and technical innovation.",
  },
  {
    name: "Carlos Hinojosa",
    title: "Co-Head of Business",
    major: "MIS and Entrepreneurship",
    year: "Junior",
    img: carlos,
    fun: "to be added",
    bio: "Leads all business and fundraising",
  },
  {
    name: "Janavi Kolpekwar",
    title: "Co-Head of Business",
    major: "Statistics and Data Science",
    year: "Senior",
    img: janavi,
    fun: "to be added",
    bio: "Leads all business and fundraising",
  },
  {
    name: "Fatima Younus",
    title: "Head of Research",
    major: "Electrical and Computer Engineering",
    year: "Junior",
    img: fatima,
    fun: "to be added",
    bio: "Leads all research and development",
  },
];

const engLeads = [
  {
    name: "Brennen Hong",
    title: "EM Systems Lead",
    major: "Electrical and Computer Engineering",
    year: "5th year master's",
    img: brennen,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Neha Ramachandran",
    title: "Levitation Lead",
    major: "Mechanical Engineering",
    year: "Sophomore",
    img: neha,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Iris Nguyen",
    title: "Fluids Lead",
    major: "Mechanical Engineering",
    year: "Sophomore",
    img: iris,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Kevin Huang",
    title: "Propulsion Lead",
    major: "Electrical and Computer Engineering",
    year: "Sophomore",
    img: kevin,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Peter DiSanto",
    title: "Embedded Systems Lead",
    major: "Electrical and Computer Engineering",
    year: "Junior",
    img: pete,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Cooper Tomlin",
    title: "Structures Lead",
    major: "Mechanical Engineering",
    year: "Junior",
    img: cooper,
    fun: "to be added",
    bio: "",
  },
  
];

const engLeads2 = [
  {
    name: "Diya Shrawagi",
    title: "Electronics System Lead",
    major: "Electrical and Computer Engineering",
    year: "Junior",
    img: diya,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Aaron You",
    title: "Power Electronics Lead",
    major: "Electrical and Computer Engineering Honors",
    year: "Junior",
    img: aaron,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Druhinh Roy",
    title: "Power Electronics Lead",
    major: "Electrical and Computer Engineering",
    year: "Sophomore",
    img: "/team/jordan.png",
    fun: "to be added",
    bio: "",
  },
  
  {
    name: "Anneke Anderson",
    title: "Mechanical System Lead",
    major: "Mechanical Engineering",
    year: "Junior",
    img: anneke,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Terry Tian",
    title: "Track Lead",
    major: "Mechanical Engineering",
    year: "Junior",
    img: terry,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Surabhi Arun",
    title: "Track Lead",
    major: "Mechanical Engineering",
    year: "Sophomore",
    img: surabhi,
    fun: "to be added",
    bio: "",
  }
  
]

const bizLeads = [
  {
    name: "Tre Fischer",
    title: "Procurement Lead",
    major: "Economics",
    year: "Senior",
    img: "",
    fun: "to be added",
    bio: "",
  },
  {
    name: "Sarai Sepulveda",
    title: "Media Lead",
    major: "English",
    year: "Senior",
    img: sarai,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Pranav Tonpe",
    title: "Analytics Lead",
    major: "Computer Science",
    year: "Junior",
    img: pranav,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Isabella Del Prado",
    title: "Internal Dev Lead",
    major: "Business",
    year: "Junior",
    img: isabella,
    fun: "to be added",
    bio: "",
  },
  {
    name: "Karthik Pelleti",
    title: "Fundraising Lead",
    major: "Finance and Math",
    year: "Junior",
    img: karthik,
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
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="
        group relative overflow-hidden cursor-pointer transition-all duration-200
        rounded-2xl border border-[#6FB5E8]/20 bg-gradient-to-b from-[#182335]/60 to-[#2a211b]/60
        w-72 md:w-80 h-[440px]
        flex flex-col
      "
    >
      {/* Image Section */}
      <div className="relative w-full flex-[0_0_75%] overflow-hidden">
        <img
          src={person.img}
          alt={person.name}
          className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.03]"
          style={{ filter: hovered ? "brightness(0.9)" : "none" }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-black/30" />
      </div>

      {/* Text Section */}
      <div className="flex flex-col justify-end flex-[0_0_25%] px-4 py-3 gap-1 text-center">
        <div className="text-white text-lg font-semibold leading-tight break-words">
          {person.name}
        </div>
        <div className="text-[#B66A3D] text-sm font-medium">
          {person.title}
        </div>

        <div className="h-px w-full bg-gradient-to-r from-white/10 via-white/5 to-transparent" />

        <div className=" text-xs text-white/80 leading-snug">
          {person.major ? (
            <p className="truncate">{person.major}</p>
          ) : null}
          {person.year ? (
            <p className="truncate">{person.year}</p>
          ) : null}
        </div>
      </div>
    </motion.a>
  );
}


const Section = ({ title, people, isFirst = false }) => {
  return (
    <section className={`mb-24 ${isFirst ? 'mt-16' : ''}`}>
      <h2 className="font-heading text-3xl text-white/90 mb-8 text-center tracking-wide">
        {title}
      </h2>
      <div className="relative flex flex-wrap gap-10 md:gap-12 justify-center items-start py-16">
        <HyperloopTrack />
        {people.map((person, idx) => (
          <LeaderCard key={idx} person={person} />
        ))}
      </div>
    </section>
  );
};

export default function Leadership() {
  return (
    <div className="relative bg-black min-h-screen py-20 px-4 font-heading">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{
          backgroundImage: "url('https://img.pikbest.com/wp/202405/twilight-the-future-of-transportation-hyperloop-concept-in-a-setting-3d-render_9836706.jpg!w700wp')"
        }}
      />
      <div className="absolute inset-0 bg-black/80" />
      
      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-5xl font-heading text-center mb-20 text-white tracking-tight">
          Meet the Team
        </h1>
      <Section title="Executive Team" people={execTeam} isFirst={true} />
      <Section title="Engineering Leads" people={engLeads} />
      <Section title="" people={engLeads2} />
      <Section title="Business Leads" people={bizLeads} />
      </div>
    </div>
  );
}
