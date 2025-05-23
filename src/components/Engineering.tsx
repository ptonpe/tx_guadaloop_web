import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import diagram from "../pod_graphic_final.png";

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
      images: [diagram]
    }
  },
  {
    id: 'track',
    label: 'Track',
    description: 'Responsible for designing, manufacturing and maintenance of our custom track.',
    skills: ['Mechanical design', 'FEA', 'Manufacturing'],
    position: { top: '65%', left: '60%' },
    content: {
      current: 'TBD',
      past: 'TBD',
      images: [diagram]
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
      images: [diagram]
    }
  },
  {
    id: 'levitation',
    label: 'Levitation',
    description: 'Contactless, energy-efficient guidance of the pod along the track.',
    skills: ['Electromagnetics', 'Modeling', 'ANSYS', 'Sensors'],
    position: { top: '48%', left: '67%' },
    content: {
      current: 'TBD',
      past: 'TBD',
      images: [diagram]
    }
  },
  {
    id: 'propulsion',
    label: 'Propulsion',
    description: 'Non-mechanical force to propel the pod—like an engine.',
    skills: ['Electromagnetics', 'ANSYS', 'Circuit theory'],
    position: { top: '18%', left: '80%' },
    content: {
      current: 'TBD',
      past: 'TBD',
      images: [diagram]
    }
  },
  {
    id: 'power',
    label: 'Power Electronics',
    description: 'Designs batteries and circuitry that powers all subsystems.',
    skills: ['Circuit Design', 'PCB', 'Battery Systems'],
    position: { top: '43%', left: '53%' },
    content: {
      current: 'TBD',
      past: 'TBD',
      images: [diagram]
    }
  },
  {
    id: 'embedded',
    label: 'Embedded Systems',
    description: 'Manages pod communication, signals, sensors, and UI.',
    skills: ['Embedded', 'Signal Processing', 'Wiring', 'UI/UX'],
    position: { top: '30%', left: '67%' },
    content: {
      current: 'TBD',
      past: 'TBD',
      images: [diagram]
    }
  }
];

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
            <div className="max-w-6xl mx-auto px-4">
              <h3 className="text-3xl font-bold mb-4">{team.label} Team</h3>
              <div className="grid md: grid-cols-2 gap-8 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-gray-300 space-y-4"
                >
                  <p className='font-sans'><strong>What We're Working On:</strong> {team.content.current}</p>
                  <p className='font-sans'><strong>Past Work:</strong> {team.content.past}</p>
                  <div className="flex flex-wrap gap-2">
                    {team.skills.map((skill, i) => (
                      <span key={i} className="bg-white/10 text-white text-sm px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex gap-4 overflow-x-auto"
                >
                  {team.content.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${team.label} image ${i + 1}`}
                      className="rounded-lg h-60 object-cover shadow-md"
                    />
                  ))}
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