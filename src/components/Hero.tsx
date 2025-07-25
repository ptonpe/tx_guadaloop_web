import React from 'react';
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from "react";
import groupPic from "../gallery/group-pic.png";

const Hero = () => {
  const [showOrgPic, setShowOrgPic] = useState(false);

  const toggleBackground = () => setShowOrgPic(prev => !prev);

  const scrollToMission = () => {
    document.getElementById("mission")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Layers */}
      <AnimatePresence initial={false}>
        <motion.div
          key={showOrgPic ? "org" : "hyperloop"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: showOrgPic
              ? `url(${groupPic})`
              : "url('https://img.pikbest.com/wp/202405/twilight-the-future-of-transportation-hyperloop-concept-in-a-setting-3d-render_9836706.jpg!w700wp')"
          }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 z-0" />

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-left">
        <p className="text-lg md:text-xl text-[#1EAEDB] mb-4 animate-fade-in">
          FUTURE OF TRANSPORT
        </p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white text-5xl font-medium tracking-wide font-heading uppercase"
        >
          Texas Guadaloop
        </motion.h1>
        <Button className="mt-10 border-2 border-white text-white bg-transparent hover:bg-white hover:text-black transition-colors px-8 py-4 text-lg font-sans">
          LEARN MORE
        </Button>
      </div>

      <button
        onClick={toggleBackground}
        className="absolute right-8 z-10 text-white hover:scale-110 transition-transform"
        aria-label="Toggle Background"
      >
        <ChevronRight
          size={32}
          strokeWidth={2.2}
          className="opacity-90 hover:opacity-100 hover:translate-x-1 transition-transform"
        />
      </button>

      {/* Scroll Button */}
      <button
        onClick={scrollToMission}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce z-10"
      >
        ↓
      </button>
    </section>
  );
};

export default Hero;




export const Gallery = () => {
  return (
    <section className="bg-black text-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Gallery (Coming Soon)</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="w-full h-48 bg-gray-800 flex items-center justify-center text-gray-500 text-sm border border-gray-700"
            >
              Placeholder
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
