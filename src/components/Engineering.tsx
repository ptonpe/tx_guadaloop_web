import React, { useState } from 'react';
import { motion } from 'framer-motion';
import diagram from "../pod_graphic_final.png";

const teams = [
  {
    id: 'structures',
    label: 'Structures',
    description: 'Responsible for designing and manufacturing the aerodynamic shell & chassis for our Hyperloop',
    skills: ['Mechanical design', 'FEA', 'Manufacturing', 'CFD'],
    position: { top: '58%', left: '30%' }
  },
  {
    id: 'track',
    label: 'Track',
    description: 'Responsible for designing, manufacturing and maintenance of our custom track.',
    skills: ['Mechanical design', 'FEA', 'Manufacturing'],
    position: { top: '65%', left: '60%' }
  },
  {
    id: 'dynamics',
    label: 'Dynamics',
    description: 'Responsible for systems providing stability, safety and braking (e.g. pneumatic braking, safety wheels).',
    skills: ['CAD', 'FEA', 'MATLAB', 'P&ID'],
    position: { top: '67%', left: '48%' }
  },
  {
    id: 'levitation',
    label: 'Levitation',
    description: 'Contactless, energy-efficient guidance of the pod along the track.',
    skills: ['Electromagnetics', 'Modeling', 'ANSYS', 'Sensors'],
    position: { top: '48%', left: '67%' }
  },
  {
    id: 'propulsion',
    label: 'Propulsion',
    description: 'Non-mechanical force to propel the pod—like an engine.',
    skills: ['Electromagnetics', 'ANSYS', 'Circuit theory'],
    position: { top: '18%', left: '80%' }
  },
  {
    id: 'power',
    label: 'Power Electronics',
    description: 'Designs batteries and circuitry that powers all subsystems.',
    skills: ['Circuit Design', 'PCB', 'Battery Systems'],
    position: { top: '43%', left: '53%' }
  },
  {
    id: 'embedded',
    label: 'Embedded Systems',
    description: 'Manages pod communication, signals, sensors, and UI.',
    skills: ['Embedded', 'Signal Processing', 'Wiring', 'UI/UX'],
    position: { top: '30%', left: '67%' }
  }
];

const Engineering = () => {
    const [active, setActive] = useState(null);

    return (
        <section className="relative bg-black text-white py-24 px-6">
            <h2 className="text-4xl text-center mb-10 font-[Verdana]">Engineering Teams</h2>
            <div className="relative max-w-5xl mx-auto">
                <img 
                    src={diagram}
                    alt="hyperloop diagram"
                    className="w-full rounded-lg opacity-60"
                />

                {teams.map(team => (
                    <button
                     key={team.id}
                     style={{top: team.position.top, left: team.position.left }}
                     className="absolute transform -translate-x-1/2 -translate-y-1/2 bg-white text-black rounded-full w-5 h-5 hover:scale-125 transition"
                     onMouseEnter={() => setActive(team)}
                     onMouseLeave={() => setActive(null)}  
                    />
                ))}

                {active && (
                    <motion.div
                        initial={{opacity: 0, y: 10}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0}}
                        className="absolute bg-[#111] p-6 rounded-lg w-72 z-10 border border-gray-700 shadow-xl"
                        style={{ top: active.position.top, left: `calc(${active.position.left} + 5%)` }}
                    >
                        <h3 className="text-xl font-semibold mb-2">{active.label}</h3>
                        <p className="text-gray-300 text-sm mb-3">{active.description}</p>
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
        </section>
    )
}

export default Engineering;