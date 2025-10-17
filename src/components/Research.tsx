import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import researchHero from "../gallery/IMG_8887_(1).jpg";
import sustainPoster from "../gallery/sustainPoster.png";
import vrBoard from "../gallery/vrBoard.png";
import fullHall from "../gallery/fullHall.png";
import guadHall from "../gallery/3DHall.png";
import vrGraph from "../gallery/vrGraph.png";
import podSpecs from "../gallery/podSpecs.png";
import TimelineDemo from "./ui/timeline-demo";

import furioso1 from "../gallery/GUAD_pod_evo/Furioso/furioso_design.jpg";
import furioso2 from "../gallery/GUAD_pod_evo/Furioso/furioso.jpg";
import furioso3 from "../gallery/GUAD_pod_evo/Furioso/furioso_internal.jpg";

import gen2_1 from "../gallery/GUAD_pod_evo/Gen II/gen2_internal.jpg";
import gen2_2 from "../gallery/GUAD_pod_evo/Gen II/gen2_team.jpg";
import gen2_3 from "../gallery/GUAD_pod_evo/Gen II/gen2_track.jpg";

import hermes1 from "../gallery/GUAD_pod_evo/Hermes/hermes_coil.jpg";
import hermes2 from "../gallery/GUAD_pod_evo/Hermes/hermes_part.jpg";
import hermes3 from "../gallery/GUAD_pod_evo/Hermes/hermes_simulation.jpg";
import hermes4 from "../gallery/GUAD_pod_evo/Hermes/hermes_structure.jpg";
import hermes5 from "../gallery/GUAD_pod_evo/Hermes/hermes_team.jpg";
import hermes6 from "../gallery/GUAD_pod_evo/Hermes/hermes_wires.jpg";

import gen4_1 from "../gallery/GUAD_pod_evo/Gen IV/gen4_eveything.jpg";
import gen4_2 from "../gallery/GUAD_pod_evo/Gen IV/gen4_internals.jpg";
import gen4_3 from "../gallery/GUAD_pod_evo/Gen IV/gen4_simulation.jpg";
import gen4_4 from "../gallery/GUAD_pod_evo/Gen IV/gen4_track.jpg";


type Tile = {
    src: string;
    alt: string;
    cls?: string;
    wrapCls?: string;
};

const tiles: Tile[] = [
    { src: sustainPoster, alt: "Sustainability in the Texas Triangle (poster)", cls: "md:col-span-3 md:row-span-3" },
    { src: vrGraph, alt: "Pre vs Post VR Survey Results", cls: "md:col-span-3" },
    { src: guadHall, alt: "VR render — glowing G sculpture", cls: "md:col-span-3" },
    { src: fullHall, alt: "VR render — gallery hall", cls: "md:col-span-3" },
    { src: vrBoard, alt: "Project Hyperloop VR (poster)", cls: "md:col-span-6 md:row-span-3" },
    { src: podSpecs, alt: "VR render — info wall", cls: "md:col-span-5 md:row-span-2" },
];

const timelineData = [
    {
        year: "2017-2020",
        title: "Furiosa Pod",
        description: "First iteration of hyperloop pod featuring fully mechanical pneumatic air bearings for levitation and damped hub motor along a metal I-Beam track for propulsion.",
        images: [
            { src: furioso1, alt: "Furioso Pod Design", caption: "Initial Pod Design Concept" },
            { src: furioso2, alt: "Furioso Pod", caption: "Furiosa Pod" },
            { src: furioso3, alt: "Pneumatic air bearing system", caption: "Pneumatic air bearing system" }
        ],
        achievements: ["SpaceX Innovation Award", "Pneumatic air bearings", "Metal I-Beam track", "Hub motor propulsion"]
    },
    {
        year: "2021-2022", 
        title: "Gen II Pod",
        description: "First implementation of mag-lev technology through N-52 Halbach Array for levitation and Linear Induction Motors (LIM) for propulsion. Served as transition between mechanical and magnetic levitation systems.",
        images: [
            { src: gen2_1, alt: "Gen II Internal Components", caption: "Internal components and mag-lev system" },
            { src: gen2_3, alt: "Metal I Beam track", caption: "Metal I Beam track" },
            { src: gen2_2, alt: "Gen II Team Photo", caption: "Gen II Team" }
        ],
        achievements: ["Mag-lev implementation", "N-52 Halbach Array", "Linear Induction Motors", "Mechanical to mag-lev transition"]
    },
    {
        year: "2022-2024",
        title: "Hermes Pod", 
        description: "Integrated full scale mag-lev systems with custom braking track design. Featured upside down U-Channel track with LIM propulsion and permanent magnetic yokes for levitation using hybrid electromagnetic solution.",
        images: [
            { src: hermes1, alt: "Hermes Electromagnetic Coil", caption: "Electromagnetic coil system" },
            { src: hermes2, alt: "Pneumatic breaking system", caption: "Pneumatic braking system" },
            { src: hermes3, alt: "Hermes simulation", caption: "Hermes simulation" },
            { src: hermes4, alt: "Hermes structure", caption: "Hermes structure" },
            { src: hermes5, alt: "Hermes Team Photo", caption: "Hermes Team" },
            { src: hermes6, alt: "LIM with coulds winded through stator", caption: "LIM with coulds winded through stator" }
        ],
        achievements: ["Full scale mag-lev", "Custom braking system", "U-Channel track design", "Hybrid electromagnetic solution"]
    },
    {
        year: "2024-2026",
        title: "Gen IV Pod",
        description: "Evolution of Hermes design with enhanced structural feasibility and mechanical bogie system. Features fluid cooling system for LIM propulsion and redesigned right-side up U-Channel track shape.",
        images: [
            { src: gen4_1, alt: "Gen IV Fully Assembled", caption: "Gen IV Fully Assembled" },
            { src: gen4_2, alt: "Mechanical Bogie Stabilization System", caption: "Mechanical Bogie Stabilization System" },
            { src: gen4_3, alt: "Gen IV Frame", caption: "Gen IV Frame" },
            { src: gen4_4, alt: "U-channel track", caption: "U-Channel track" }
        ],
        achievements: ["Mechanical bogie system", "Fluid cooling for LIM", "Enhanced structural design", "Right-side up U-Channel"]
    }
];

function TileButton({ t, onOpen }: { t: Tile; onOpen: () => void }) {
    return (
        <button
            onClick={onOpen}
            className={`group relative isolate overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-sm ${t.cls}`}
        >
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

function ImageCarousel({ images }: { images: Array<{src: string, alt: string, caption: string}> }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const goToImage = (index: number) => {
        setCurrentIndex(index);
    };

    return (
        <>
            {/* Main carousel container */}
            <motion.div 
                className="relative mb-4 overflow-hidden rounded-xl border border-white/20 bg-black/20"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
            >
                {/* Main image */}
                <div className="relative h-48 w-full">
                    <motion.img 
                        key={currentIndex}
                        src={images[currentIndex].src}
                        alt={images[currentIndex].alt}
                        className="w-full h-full object-cover cursor-pointer"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={() => setIsLightboxOpen(true)}
                    />
                    
                    {/* Navigation arrows */}
                    {images.length > 1 && (
                        <>
                            <button
                                onClick={prevImage}
                                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-1.5 transition-all duration-200 backdrop-blur-sm"
                            >
                                <ChevronLeft className="w-4 h-4 text-white" />
                            </button>
                            <button
                                onClick={nextImage}
                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-1.5 transition-all duration-200 backdrop-blur-sm"
                            >
                                <ChevronRight className="w-4 h-4 text-white" />
                            </button>
                        </>
                    )}

                    {/* Image counter */}
                    {images.length > 1 && (
                        <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 text-xs text-white">
                            {currentIndex + 1} / {images.length}
                        </div>
                    )}
                </div>

                {/* Image caption */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                    <p className="text-white text-sm font-medium">
                        {images[currentIndex].caption}
                    </p>
                </div>
            </motion.div>

            {/* Thumbnail strip */}
            {images.length > 1 && (
                <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => goToImage(index)}
                            className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                                index === currentIndex 
                                    ? 'border-[#B66A3D] ring-1 ring-[#B66A3D]/50' 
                                    : 'border-white/20 hover:border-white/40'
                            }`}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}

            {/* Lightbox */}
            <AnimatePresence>
                {isLightboxOpen && (
                    <motion.div
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsLightboxOpen(false)}
                    >
                        <motion.div
                            className="relative max-h-[90vh] max-w-[90vw]"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={images[currentIndex].src}
                                alt={images[currentIndex].alt}
                                className="max-h-full max-w-full rounded-lg"
                            />
                            
                            {/* Lightbox navigation */}
                            {images.length > 1 && (
                                <>
                                    <button
                                        onClick={prevImage}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-all duration-200"
                                    >
                                        <ChevronLeft className="w-6 h-6 text-white" />
                                    </button>
                                    <button
                                        onClick={nextImage}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-all duration-200"
                                    >
                                        <ChevronRight className="w-6 h-6 text-white" />
                                    </button>
                                </>
                            )}
                            
                            {/* Close button */}
                            <button
                                onClick={() => setIsLightboxOpen(false)}
                                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 rounded-full p-2 text-white transition-all duration-200"
                            >
                                ✕
                            </button>
                            
                            {/* Caption in lightbox */}
                            <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
                                <p className="text-white text-center">
                                    {images[currentIndex].caption}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

function TimelineItem({ data, index, isVisible }: { data: typeof timelineData[0], index: number, isVisible: boolean }) {
    const isLeft = index % 2 === 0;
    
    return (
        <motion.div 
            className="relative"
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: .2 }}
        >
            {/* Timeline dot */}
            <div className="absolute left-1/2 transform -translate-x-1/2 z-20">
                <motion.div 
                    className="w-6 h-6 bg-[#B66A3D] rounded-full border-4 border-white shadow-lg"
                    animate={isVisible ? { scale: 1, boxShadow: "0 0 20px rgba(182, 106, 61, 0.5)" } : { scale: 0.8 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                />
            </div>

            {/* Content */}
            <div className={`flex ${isLeft ? 'justify-end pr-8' : 'justify-start pl-8'} mb-16`}>
                <motion.div 
                    className={`max-w-lg ${isLeft ? 'text-right' : 'text-left'}`}
                    initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? 50 : -50 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    {/* Year badge */}
                    <div className={`inline-block px-4 py-2 bg-gradient-to-r from-[#B66A3D] to-[#6FB5E8] rounded-full text-white font-bold text-lg mb-4`}>
                        {data.year}
                    </div>
                    
                    {/* Image Carousel */}
                    <ImageCarousel images={data.images} />
                    
                    {/* Title and description */}
                    <h3 className="text-2xl font-bold text-white mb-3">{data.title}</h3>
                    <p className="text-white/80 mb-4 leading-relaxed">{data.description}</p>
                    
                    {/* Achievements */}
                    <div className="space-y-2">
                        {data.achievements.map((achievement, i) => (
                            <motion.div 
                                key={i}
                                className={`inline-block px-3 py-1 bg-white/10 rounded-full text-sm text-white/90 mr-2 mb-2`}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                            >
                                {achievement}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

function ScrollingTimeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(timelineData.length).fill(false));
    
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;
            
            const container = containerRef.current;
            const containerTop = container.offsetTop;
            const containerHeight = container.offsetHeight;
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;
            
            const newVisibleItems = timelineData.map((_, index) => {
                const itemPosition = containerTop + (containerHeight / timelineData.length) * index;
                const itemCenter = itemPosition + (containerHeight / timelineData.length) * 0.5;
                
                return scrollY + windowHeight * 0.93 > itemCenter;
            });
            
            setVisibleItems(newVisibleItems);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const lineProgress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section ref={containerRef} className="relative bg-black text-white py-24 overflow-hidden">
            <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6">
                {/* Header */}
                <motion.div 
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-[#B66A3D] to-[#6FB5E8] bg-clip-text text-transparent">
                            Pod Evolution
                        </span>
                    </h2>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto">
                        Our evolution from mechanical systems to advanced magnetic levitation technology
                    </p>
                </motion.div>

                {/* Timeline container */}
                <div className="relative">
                    {/* Central timeline bar */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-transparent via-white/20 to-transparent h-full z-10" />
                    
                    {/* Animated progress line */}
                    <motion.div 
                        className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-[#B66A3D] to-[#6FB5E8] z-20"
                        style={{ height: lineProgress }}
                    />

                    {/* Timeline items */}
                    <div className="space-y-0">
                        {timelineData.map((data, index) => (
                            <TimelineItem 
                                key={data.year}
                                data={data}
                                index={index}
                                isVisible={visibleItems[index]}
                            />
                        ))}
                    </div>
                </div>

                {/* Bottom CTA */}
                <motion.div 
                    className="text-center mt-20"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className="inline-block px-8 py-4 bg-gradient-to-r from-[#B66A3D]/20 to-[#6FB5E8]/20 rounded-xl border border-white/10">
                        <p className="text-white/90 font-semibold">Innovation continues with Gen IV and beyond...</p>
                    </div>
                </motion.div>
            </div>
        </section>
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
                            <h4 className="text-lg font-semibold text-white/90">What's next</h4>
                            <ul className="list-disc pl-5 text-white/80 space-y-1">
                                <li>corridor-level emissions + cost bands</li>
                                <li>VR follow-ups at 30/90 days (durability)</li>
                                <li>open dataset + methods for reproducibility</li>
                            </ul>
                        </div>
                    </div>

                    {/* Right: media wall */}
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