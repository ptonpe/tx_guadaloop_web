import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import researchHero from "../gallery/IMG_8887_(1).jpg";

import sustainPoster from "../gallery/sustainPoster.png";
import vrBoard from "../gallery/vrBoard.png";
import fullHall from "../gallery/fullHall.png";
import guadHall from "../gallery/3DHall.png";
import vrGraph from "../gallery/vrGraph.png";
import podSpecs from "../gallery/podSpecs.png";
import TimelineDemo from "./ui/timeline-demo";

type Tile = {
    src: string;
    alt: string;
    cls?: string;      // styles for the inner tile (img/button)
    wrapCls?: string;  // styles for the grid cell (col/row spans)
  };
  const tiles: Tile[] = [
    { src: sustainPoster, alt: "Sustainability in the Texas Triangle (poster)", cls: "md:col-span-3 md:row-span-3" },
    { src: vrGraph, alt: "Pre vs Post VR Survey Results", cls: "md:col-span-3" },
    { src: guadHall, alt: "VR render — glowing G sculpture", cls: "md:col-span-3" },
    { src: fullHall, alt: "VR render — gallery hall", cls: "md:col-span-3" },
    { src: vrBoard, alt: "Project Hyperloop VR (poster)", cls: "md:col-span-6 md:row-span-3" },
    { src: podSpecs, alt: "VR render — info wall", cls: "md:col-span-5 md:row-span-2" },
];

function TileButton({ t, onOpen }: { t: Tile; onOpen: () => void }) {
    return (
      <button
        onClick={onOpen}
        className={`group relative isolate overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-sm ${t.cls}`}
      >
        {/* small internal padding prevents visual collision */}
        <div className="h-full w-full p-1">
          <img
            src={t.src}
            alt={t.alt}
            loading="lazy"
            className="block h-full w-full rounded-lg object-cover
                       transition-transform duration-400 ease-out
                       group-hover:scale-[1.005] group-hover:brightness-105"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl" />
      </button>
    );
  }
  


export default function Research() {
    const [openIx, setOpenIx] = useState<number | null>(null);

    return (
        <section className="bg-black text-white font-heading">
            {/* ===== Hero ===== */}
            <div className="relative h-[70vh] w-full overflow-hidden">
                <img src={researchHero} alt="research hero" className="absolute inset-0 h-full w-full object-cover opacity-35" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30" />
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-semibold tracking-tight"
                    >
                        Research
                    </motion.h1>

                </div>
            </div>

            {/* ===== Body ===== */}
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
                <div className="grid md:grid-cols-12 gap-10 items-start">
                    <div className="md:col-span-5 space-y-10">
                        <div className="space-y-3">
                            <h3 className="text-2xl font-semibold text-[#B66A3D]">What we do</h3>
                            <p className="text-white/80">
                                We bridge engineering and business with evidence: sustainability studies, VR-based public outreach,
                                and quantitative evaluation. Our goal is to answer <em>where</em> hyperloop works, <em>why</em> it works,
                                and <em>how</em> to prove it.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-xl font-semibold text-[#6FB5E8]">Sustainability focus</h4>
                            <ul className="list-disc pl-5 text-white/80 space-y-1">
                                <li>Texas Triangle corridor analysis (DFW–HOU–SAT–AUS)</li>
                                <li>environment, economy, equity model (lifecycle + demand)</li>
                                <li>freight/hybrid use-case exploration and corridor selection</li>
                            </ul>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                                    <div className="text-lg font-bold">3 pillars</div>
                                    <div className="text-xs text-white/60">Env • Econ • Fin</div>
                                </div>
                                <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                                    <div className="text-lg font-bold">4 cities</div>
                                    <div className="text-xs text-white/60">Texas megaregion</div>
                                </div>
                                <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                                    <div className="text-lg font-bold">Multi-modal</div>
                                    <div className="text-xs text-white/60">Freight + passenger</div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-xl font-semibold text-[#6FB5E8]">VR perception study</h4>
                            <p className="text-white/80">
                                Immersive VR moved the needle across all 8 metrics (safety → learn). participants reported higher
                                willingness to ride and better understanding of mechanisms.
                            </p>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                                    <div className="text-lg font-bold">+0.7–1.1</div>
                                    <div className="text-xs text-white/60">mean Likert gain</div>
                                </div>
                                <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                                    <div className="text-lg font-bold">8</div>
                                    <div className="text-xs text-white/60">perception metrics</div>
                                </div>
                                <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                                    <div className="text-lg font-bold">n=100</div>
                                    <div className="text-xs text-white/60">participants</div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h4 className="text-lg font-semibold text-white/90">What’s next</h4>
                            <ul className="list-disc pl-5 text-white/80 space-y-1">
                                <li>corridor-level emissions + cost bands</li>
                                <li>VR follow-ups at 30/90 days (durability)</li>
                                <li>open dataset + methods for reproducibility</li>
                            </ul>
                        </div>
                    </div>

                    {/* Right: media wall (no carousel) */}
                    <div className="md:col-span-7">
                        <div className="min-w-0 grid grid-cols-6 gap-4 auto-rows-[7rem] md:auto-rows-[9rem]">
                            {tiles.map((t, i) => (
                                <TileButton key={i} t={t} onOpen={() => setOpenIx(i)} />
                            ))}
                        </div>

                    </div>
                </div>
            </div>

            {/* Timeline Section */}
            <TimelineDemo />

            {/* Lightbox */}
            <AnimatePresence>
                {openIx !== null && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpenIx(null)}
                    >
                        <motion.img
                            src={tiles[openIx].src}
                            alt={tiles[openIx].alt}
                            className="max-h-[90vh] max-w-[92vw] rounded-xl border border-white/10 shadow-2xl object-contain"
                            initial={{ scale: 0.97, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.98, opacity: 0 }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
