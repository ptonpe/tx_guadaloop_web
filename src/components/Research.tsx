import React from "react";
import { motion } from "framer-motion";
import ParticlesCanvas from "./ParticlesCanvas";
import bg_pic from "../../public/researchFront.jpg";
import researchPic from "../gallery/IMG_8887_(1).jpg";

const researchAreas = [
    {
        title: "What does the research team do?",
        description:
            "Developing research about the Hyperloop to determine the applicability/sustainability of the Hyperloop in society. The Research Team acts as a bridge between Engineering and Business Teams, focusing on the reality of Hyperloop implementation both in terms of future use cases and major limitations/barriers.",
        angle: 300,
    },
    {
        title: "Our Main Responsibilities",
        description: (
            <ul className="list-disc pl-5 text-xs text-white/80 space-y-1">
                <li>Develop Research to compete in EHW/Hyperloop Global</li>
                <li>Publish Research about Hyperloop</li>
                <li>Creating innovative ideas for the Hyperloop</li>
                <li>Learn how hyperloop can be applied in the real world</li>
            </ul>
        ),
        angle: 230,
    },
    {
        title: "Skills",
        description: "Technical Writing, Conducting Market Research, Presenting",
        angle: 120,
    },
];

const Research = () => {
    return (
        <>
            <section className="relative bg-black text-white font-heading overflow-hidden h-[80vh] flex items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src={researchPic}
                        alt="Research Background"
                        className="w-full h-full object-cover opacity-30 scale-110 translate-y-10"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/30" />
                </div>

                <div className="relative z-10 text-center px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="text-5xl font-semibold"
                    >
                        Research
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-gray-300 text-lg max-w-2xl mx-auto mt-4"
                    >
                        The Bridge between Engineering and Business
                    </motion.p>
                </div>
            </section>

            {/* Orbit Module Section */}
            <section className="relative bg-black text-white font-heading overflow-hidden py-32">
                <ParticlesCanvas />

                <div className="relative flex items-center justify-center z-10">
                    <div className="relative w-[30rem] h-[30rem] rounded-full border border-white/10">
                        {researchAreas.map((area, i) => {
                            const angle = (area.angle * Math.PI) / 180;
                            const radius = 200;
                            const x = Math.cos(angle) * radius + 240;
                            const y = Math.sin(angle) * radius + 240;
                            const xOffset = area.title.includes("Responsibilities") ? -200 : 0;

                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.6 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="absolute w-56 p-4 bg-zinc-900/80 border border-white/10 backdrop-blur-md text-sm rounded-lg shadow-lg hover:shadow-white/10 hover:scale-105 transition-all"
                                    style={{ left: `${x + xOffset}px`, top: `${y}px` }}
                                >
                                    <h3 className="font-semibold text-white/90 mb-1">
                                        {area.title}
                                    </h3>
                                    <div className="text-gray-400 text-xs leading-relaxed">
                                        {area.description}
                                    </div>
                                </motion.div>
                            );
                        })}

                        <div className="absolute top-1/2 left-1/2 w-28 h-28 bg-gradient-to-br from-[#6FB5E8] to-[#B66A3D] rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse shadow-xl shadow-[#6FB5E8]/20" />
                    </div>
                </div>
            </section>
        </>
    );
};

export default Research;
