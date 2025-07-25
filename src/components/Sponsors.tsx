import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ---- LOGO ASSETS ----
import blueOrigin from "../logos/blue-origin-logo.png";
import greenFund from "../logos/green-fund-logo.webp";
import lockheedMartin from "../logos/lockheed-logo.jpg";
import tarka from "../logos/tarka-logo.jpg";
import vicor from "../logos/vicor-logo.webp";
import mws from "../logos/mws-logo.jpg";
import ti from "../logos/ti-logo.png";
import packet from "../lib/corporate-packet24-25.pdf";
import { cn } from "@/lib/utils";

const fundraisingData = [
    { label: "$25,000 — Pod Construction", amount: 25000, key: "pod" },
    { label: "$15,000 — Test Track", amount: 15000, key: "track" },
    { label: "$10,800 — Competition", amount: 10800, key: "comp" },
];


const sponsors = [
    { name: "Blue Origin", img: blueOrigin },
    { name: "UT Austin Green Fund", img: greenFund },
    { name: "Lockheed Martin", img: lockheedMartin },
    { name: "Tarka Indian Kitchen", img: tarka },
    { name: "Vicor Power", img: vicor },
    { name: "MWS Wire Industries", img: mws },
    { name: "Texas Instruments", img: ti },
];

const progressChunks = [
    {
        label: "$25,000",
        value: 25000,
        color: "bg-white/90",
        text: "Pod Construction: Research and construction of a functional, levitating hyperloop system",
    },
    {
        label: "$15,000",
        value: 15000,
        color: "bg-white/70",
        text: "Test Track: Development of complementary test track",
    },
    {
        label: "$10,800",
        value: 10800,
        color: "bg-white/40",
        text: "Competition: Competition-related expenses (shipping and travel)",
    },
];
const totalGoal = 50000;

function LogoCarousel({ sponsors, speed = 40 }) {
    const logos = [...sponsors, ...sponsors];
    return (
        <div className="w-full overflow-x-hidden py-10 select-none bg-zinc-950/80 shadow-2xl mb-14">
            <motion.div
                className="flex gap-28 items-center"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "linear",
                    duration: speed,
                }}
                style={{ width: "max-content" }}
            >
                {logos.map((s, i) => (
                    <div
                        key={i}
                        className="flex flex-col items-center min-w-[200px] mx-2 group"
                    >
                        <motion.div
                            whileHover={{
                                scale: 1.12,
                                y: -12,
                                rotate: i % 2 === 0 ? 0 : 0,
                                filter: "brightness(1.15)",
                            }}
                            className="flex items-center justify-center w-48 h-32 transition-all duration-200 bg-zinc-950/80"
                        // no border, no shadow, bg same as carousel
                        >
                            <img
                                src={s.img}
                                alt={s.name}
                                className="max-h-24 max-w-[168px] object-contain drop-shadow-[0_4px_24px_#10121e]"
                                draggable={false}
                            />
                        </motion.div>
                        <div className="mt-3 text-sm md:text-base font-bold text-white text-center transition-all">
                            {s.name}
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}



// --- CHUNKED PROGRESS BAR ---
// --- Fund Progress Component ---
const FundProgress = ({ chunks }) => {
    const [hovered, setHovered] = useState<number | null>(null);
    const pct = (v: number) => Math.round((v / totalGoal) * 100);

    return (
        <div className="w-full mt-8 mb-6">
            <div className="relative w-full h-8 rounded-full overflow-hidden bg-zinc-800 border border-zinc-700 shadow-lg flex">
                {chunks.map((chunk, idx) => (
                    <div
                        key={idx}
                        className={`h-full ${chunk.color} transition-all duration-300 cursor-pointer border-r border-zinc-700 last:border-none`}
                        style={{ width: `${pct(chunk.value)}%` }}
                        onMouseEnter={() => setHovered(idx)}
                        onMouseLeave={() => setHovered(null)}
                    >
                        <div
                            className={`w-full h-full transition-all duration-300 ${hovered === idx ? "brightness-150 shadow-[0_0_32px_8px_#FFD9A0], shadow-[0_0_12px_4px_#D89055] z-10" : ""}`}
                        />
                    </div>
                ))}
            </div>
            <div className="flex text-xs pt-3 text-zinc-400">
                {chunks.map((chunk, idx) => (
                    <div
                        key={idx}
                        className="font-semibold tracking-wide text-center"
                        style={{ width: `${Math.round((chunk.value / totalGoal) * 100)}%` }}
                    >
                        {chunk.label}
                    </div>
                ))}
            </div>

            <ul className="mt-6 space-y-2">
                {chunks.map((chunk, idx) => (
                    <li
                        key={idx}
                        className={`transition-all text-white/90 text-lg ${hovered === idx ? "text-white font-bold" : ""
                            }`}
                    >
                        • {chunk.text}
                    </li>
                ))}
            </ul>
        </div>
    );
};


const CORPORATE_PDF = "/Guadaloop 2024-25 Corporate Packet.pdf";

// --- PAGE ---
export default function Sponsors() {
    return (
        <section className="relative bg-[#171A1C] min-h-screen pt-12 overflow-x-hidden pb-32 font-sans">
            <div className="w-full mb-4">
                <h1 className="font-heading text-3xl md:text-4xl text-center text-white font-bold tracking-tight py-8">
                    Our Sponsors
                </h1>
            </div>

            {/* LOGO CAROUSEL */}
            <div className="max-w-10xl mx-auto">
                <LogoCarousel sponsors={sponsors} speed={32} />
            </div>

            {/* Become a Sponsor Section */}
            <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-8 pt-10 pb-16">
                {/* Left Card */}
                <div className="bg-zinc-900/80 backdrop-blur-lg border border-zinc-700 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-2xl font-semibold text-[#D89055] mb-4 font-heading">
                        Become a Sponsor
                    </h3>
                    <p className="text-white/90 text-md leading-relaxed mb-6">
                        Our team is powered by generous financial and in-kind contributions (tax deductible). By donating to Texas Guadaloop, you're supporting not only cutting-edge green tech, but a team of innovators who want to change the world.
                    </p>
                    <p className="text-white/90 text-md leading-relaxed mb-6">
                        Contributions may be financial or material. Email us at{" "}
                        <span className="text-[#81C3F5]">uthyperloopengineering@gmail.com</span> to learn how you can help.
                    </p>
                    <a
                        href="mailto:uthyperloopengineering@gmail.com"
                        className="inline-block mt-2 px-6 py-2 bg-[#262A2F] text-[#D89055] rounded-full text-md font-semibold shadow border border-[#393D41] hover:scale-105 transition"
                    >
                        Contact Us
                    </a>
                </div>

                {/* Right Card */}
                <div className="bg-zinc-900/80 backdrop-blur-lg border border-zinc-700 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-2xl font-semibold text-[#D89055] mb-4 font-heading">
                        Our Fundraising Goal: $50,000
                    </h3>
                    <FundProgress chunks={progressChunks} />
                </div>
            </div>


            {/* Corporate PDF */}
            <div className="relative max-w-4xl mx-auto px-6 mb-20 z-20">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="bg-zinc-900/80 backdrop-blur-md rounded-2xl shadow-2xl px-8 py-8 flex flex-col items-center border border-zinc-700"
                >
                    <h3 className="text-2xl font-bold text-[#D89055] mb-8 font-heading">Corporate Package</h3>
                    <iframe
                        src={packet}
                        className="w-full h-[700px] rounded-lg border-2 border-zinc-700 shadow-lg"
                        title="Corporate Packet"
                    />
                </motion.div>
            </div>

            {/* Impact Timeline */}
            <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 mb-29 z-20">
                {/* Green Fund */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="relative bg-zinc-900/80 backdrop-blur-md border border-zinc-700 rounded-2xl shadow-xl p-8"
                >
                    <div className="text-xl font-bold text-[#81C3F5] mb-2 font-heading">Green Fund Texas 2024</div>
                    <p className="text-white/85 mb-6">
                        We were announced as one of the winners of the Green Fund in spring 2024. We received a 26K grant from them during the Fall semester.
                        This demonstrates reinforced support from UT Austin towards our project and more generally towards our efforts in sustainability.
                        This money will assist our research for cleaner and more efficient transportation technology.
                    </p>
                    <a
                        href="https://greenfund.utexas.edu/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 px-6 py-2 bg-[#262A2F] text-[#81C3F5] rounded-full font-semibold shadow hover:scale-105 border border-zinc-600 transition"
                    >
                        Learn More
                    </a>
                </motion.div>
                {/* Hornraiser */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="relative bg-zinc-900/80 backdrop-blur-md border border-zinc-700 rounded-2xl shadow-xl p-8"
                >
                    <div className="text-xl font-bold text-[#D89055] mb-2 font-heading">Hornraiser Campaign 2020</div>
                    <p className="text-white/85 mb-6">
                        Thank you to the contribution of our 34 donors who have supported our mission with their donations.
                        We fundraised over $12,000 during the Hornraiser Campaign in 2020, and you can learn more about our campaign by clicking below.
                    </p>
                    <a
                        href="https://hornraiser.utexas.edu/project/20053"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 px-6 py-2 bg-[#262A2F] text-[#D89055] rounded-full font-semibold shadow hover:scale-105 border border-zinc-600 transition"
                    >
                        Learn More
                    </a>
                </motion.div>
            </div>

            <div className="text-center z-40 relative mt-12">
                <div className="inline-block bg-zinc-900/90 px-8 py-6 rounded-2xl shadow-2xl mb-6 border border-zinc-700 max-w-4xl w-full">
                    <div className="text-2xl font-heading font-semibold mb-2 text-white/90">
                        SUPPORT TEXAS GUADALOOP
                    </div>
                    <p className="text-gray-300 mb-10">
                        Become a part of Texas Guadaloop’s success and donate to help us further our research and development of the Hyperloop pod. All donations help Texas get closer to the clean and efficient transportation system that we all deserve.
                    </p>
                    <a
                        href="mailto:uthyperloopengineering@gmail.com"
                        className="px-8 py-3 rounded-full bg-[#262A2F] text-[#D89055] font-bold text-lg shadow-lg border border-zinc-600 hover:scale-105 transition"
                    >
                        Donate Now
                    </a>
                </div>
            </div>
        </section>
    );
}
