import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import diagram from "../pod_graphic_final.png";
import structures1 from "../gallery/structures/structures1.jpg";
import structures2 from "../gallery/structures/structures2.jpg";
import structures3 from "../gallery/structures/structures3.jpg";
import structures4 from "../gallery/structures/structures4.jpeg";
import track1 from "../gallery/track/track1.jpeg";
import track2 from "../gallery/track/track2.jpg";
import track3 from "../gallery/track/track3.jpg";
import track4 from "../gallery/track/track4.jpg";
import dynamics1 from "../gallery/dynamics/dynamics1.jpg";
import dynamics2 from "../gallery/dynamics/dynamics2.jpg";
import dynamics3 from "../gallery/dynamics/dynamics3.jpg";
import levitation1 from "../gallery/levitation/levitation1.jpg";
import levitation2 from "../gallery/levitation/levitation2.jpg";
import levitation3 from "../gallery/levitation/levitation3.jpg";
import propulsion1 from "../gallery/propulsion/propulsion1.jpg";
import propulsion2 from "../gallery/propulsion/propulsion2.jpg";
import propulsion3 from "../gallery/propulsion/propulsion3.jpg";
import power1 from "../gallery/power_electronics/electronics1.jpg";
import power2 from "../gallery/power_electronics/electronics2.jpg";
import power3 from "../gallery/power_electronics/electronics3.jpg";
import embedded1 from "../gallery/embedded_systems/embedded1.jpg";
import embedded2 from "../gallery/embedded_systems/embedded2.jpg";
import embedded3 from "../gallery/embedded_systems/embedded3.jpg";




const teams = [
  {
    id: 'structures',
    label: 'Structures',
    description: 'Responsible for designing and manufacturing the aerodynamic shell & chassis for our Hyperloop',
    skills: ['Mechanical design', 'FEA', 'Manufacturing', 'CFD'],
    position: { top: '58%', left: '30%' },
    content: {
      current: 'TBD',
      past: 'TBD',
      images: [
        structures1,
        structures2,
        structures3,
        structures4
      ]
    }
  },
  {
    id: 'track',
    label: 'Track',
    description: 'Responsible for designing, manufacturing and maintenance of our custom track.',
    skills: ['Solidworks', 'CAD', 'FEA', 'Manufacuring', 'Machining', 'GD&T'],
    position: { top: '65%', left: '60%' },
    content: {
      current: 'Finalizing track manufacturing, new design for potential turning and lane switching of track',
      past: 'Completed the track design with vibration dampening feature and leveling system, partially finished procurement',
      images: [
        track1,
        track2,
        track3,
        track4
      ]
    }
  },
  {
    id: 'dynamics',
    label: 'Dynamics',
    description: 'Responsible for systems providing stability, safety and braking (e.g. pneumatic braking, safety wheels).',
    skills: ['CAD', 'FEA', 'MATLAB', 'P&ID'],
    position: { top: '67%', left: '48%' },
    content: {
      current: 'TBD',
      past: 'TBD',
      images: [
        dynamics1,
        dynamics2,
        dynamics3,
      ]
    }
  },
  {
    id: 'levitation',
    label: 'Levitation',
    description: 'Contactless, energy-efficient guidance of the pod along the track.',
    skills: ['Electromagnetism', 'PID', 'CAD', 'Control systems', 'EM Simulation', 'Steel manufacturing'],
    position: { top: '48%', left: '67%' },
    content: {
      current: '2 yoke magnetic levitation, PID research, EM Simulations',
      past: 'Single Yoke Levitation, Digital Twin of Four Yoke Simulation',
      images: [
        levitation1,
        levitation2,
        levitation3,
      ]
    }
  },
  {
    id: 'propulsion',
    label: 'Propulsion',
    description: 'Non-mechanical force to propel the pod, like an engine.',
    skills: ['Electromechanics', 'CAD', 'EM Simulation', 'Contactless traction', 'PCB Design', 'High Power AC'],
    position: { top: '18%', left: '80%' },
    content: {
      current: 'Manufacture EMI shield and cooling arrays for LIM and inverter, finalize PCB assembly and subsytem integration, Program inverter through serial connection, EM simulation of subsystem',
      past: 'CAD for inverter cooling system and EMI shield, LIM performance testing, characterization, and assembly; Designed and manufactured inverter controller PCB and DC input reverse voltage isolation PCB',
      images: [
        propulsion1,
        propulsion2,
        propulsion3,
      ]
    }
  },
  {
    id: 'power',
    label: 'Power Electronics',
    description: 'Designs batteries and circuitry that powers all subsystems.',
    skills: ['Electrical Design', 'Manufacturing', 'Testing'],
    position: { top: '43%', left: '53%' },
    content: {
      current: 'Assembly of the high voltage (HV) and low voltage (LV) systems',
      past: 'Design and procurement of HV and LV parts and circuit',
      images: [
        power1,
        power2,
        power3,
      ]
    }
  },
  {
    id: 'embedded',
    label: 'Embedded Systems',
    description: 'Manages pod communication, signals, sensors, and UI.',
    skills: ['Embedded', 'Signal Processing', 'Wiring', 'UI/UX'],
    position: { top: '30%', left: '67%' },
    content: {
      current: 'Custom hub unit design, wireless communication, real-time GUI',
      past: 'FSM, CAN, Sensor Calibration',
      images: [
        embedded1,
        embedded2,
        embedded3,
      ]
    }
  }
];

function TeamGallery({ images = [], label }: { images: string[]; label: string }) {
  const [ix, setIx] = useState(0);
  const [open, setOpen] = useState(false);
  if (!images.length) return null;

  const openImg = (i: number) => { setIx(i); setOpen(true); };

  // 👇 only Structures/Track use 4 images (and only if you actually passed 4)
  const isQuad = (label === 'Structures' || label === 'Track') && images.length >= 4;

  return (
    <>
      {/* desktop/tablet */}
      <div className="hidden md:grid md:grid-cols-12 gap-3 w-full items-center">
        {/* HERO */}
        <button
          onClick={() => openImg(0)}
          className="md:col-span-7 relative overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow self-center"
        >
          <img src={images[0]} alt={`${label} hero`} className="h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl" />
        </button>

        {/* STACKED */}
        <div className={`md:col-span-5 grid ${isQuad ? 'grid-rows-3' : 'grid-rows-2'} gap-3 self-start`}>
          <button
            onClick={() => openImg(1)}
            className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow aspect-[16/9]"
          >
            <img src={images[1]} alt={`${label} 2`} className="h-full w-full object-cover" />
          </button>
          <button
            onClick={() => openImg(2)}
            className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow aspect-[16/9]"
          >
            <img src={images[2]} alt={`${label} 3`} className="h-full w-full object-cover" />
          </button>

          {/* 👇 the extra pic for Structures/Track */}
          {isQuad && (
            <button
              onClick={() => openImg(3)}
              className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow aspect-[16/9]"
            >
              <img src={images[3]} alt={`${label} 4`} className="h-full w-full object-cover" />
            </button>
          )}
        </div>
      </div>

      {/* mobile */}
      <div className="md:hidden grid grid-cols-2 gap-3">
        <button
          onClick={() => openImg(0)}
          className="col-span-2 relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow"
        >
          <img src={images[0]} alt={`${label} hero`} className="h-full w-full object-cover" />
        </button>
        <button onClick={() => openImg(1)} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow">
          <img src={images[1]} alt={`${label} 2`} className="h-full w-full object-cover" />
        </button>
        <button onClick={() => openImg(2)} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow">
          <img src={images[2]} alt={`${label} 3`} className="h-full w-full object-cover" />
        </button>
        {isQuad && (
          <button onClick={() => openImg(3)} className="col-span-2 relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow">
            <img src={images[3]} alt={`${label} 4`} className="h-full w-full object-cover" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.img
              src={images[ix]}
              alt={`${label} enlarged`}
              className="max-h-[85vh] max-w-[90vw] rounded-xl border border-white/10 shadow-2xl object-contain"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}




const Engineering = () => {
  const [active, setActive] = useState(null);
  const sliderRef = useRef(null);

  const scrollToTeam = (id) => {
    const section = document.getElementById(`team-${id}`);
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative bg-black text-white py-24 px-6 font-sans">
      <h2 className="text-4xl text-center mb-10 font-heading font-bold">Engineering Teams</h2>
      <div className="relative max-w-5xl mx-auto">
        <img
          src={diagram}
          alt="hyperloop diagram"
          className="w-full rounded-lg opacity-60"
        />

        {teams.map(team => (
          <button
            key={team.id}
            style={{ top: team.position.top, left: team.position.left }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 bg-white text-black rounded-full w-5 h-5 hover:scale-125 transition"
            onClick={() => scrollToTeam(team.id)}
            onMouseEnter={() => setActive(team)}
            onMouseLeave={() => setActive(null)}
          />
        ))}

        {active && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bg-[#111] p-6 rounded-lg w-72 z-10 border border-gray-700 shadow-xl"
            style={{ top: active.position.top, left: `calc(${active.position.left} + 5%)` }}
          >
            <h3 className="text-xl font-semibold mb-2 font-heading">{active.label}</h3>
            <p className="text-gray-300 text-sm mb-3 font-sans">{active.description}</p>
            <div className="flex flex-wrap gap-2">
              {active.skills.map((skill, i) => (
                <span key={i} className="bg-gray-800 px-2 py-1 rounded text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>


      <div className="mt-24 space-y-24" ref={sliderRef}>
        {teams.map(team => (
          <section id={`team-${team.id}`} key={team.id} className="scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 mb-10">
              <div className="grid md:grid-cols-12 md:grid-rows-[auto_1fr] items-start gap-8">
                {/* row 1: header (left) */}
                <h3 className="md:col-span-5 md:row-start-1 text-3xl font-bold font-header text-[#B66A3D] m-0">
                  {team.label} Team
                </h3>

                {/* rows 1–2: gallery (right) */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="md:col-span-7 md:row-span-2 md:row-start-1 self-start"
                >
                  <TeamGallery images={team.content.images} label={team.label} />
                </motion.div>

                {/* row 2: body (left) */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="md:col-span-5 md:row-start-2 text-gray-300 space-y-3"
                >
                  <p className="font-sans"><strong>What we're working on:</strong> {team.content.current}</p>
                  <p className="font-sans"><strong>Past work:</strong> {team.content.past}</p>
                  <div className="flex flex-wrap gap-2">
                    {team.skills.map((s, i) => (
                      <span key={i} className="bg-white/10 text-white text-sm px-2 py-1 rounded">{s}</span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

          </section>
        ))}
      </div>
    </section>
  );
};

export default Engineering;