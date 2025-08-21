import React from 'react';
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from "react";
import ehwPic from "../gallery/ehw-landing.jpg";
import groupPic from "../gallery/group-pic.png";

import pic1 from "../gallery/IMG_3734.jpeg";
import pic2 from "../gallery/IMG_3749.jpeg";
import pic3 from "../gallery/IMG_5987.jpeg";
import pic4 from "../gallery/IMG_6030.jpeg";
import pic5 from "../gallery/IMG_9284.jpeg";
import levitationPic from "../gallery/levitation-workday1.jpg";
import levitationPic2 from "../gallery/levitation-workday2.jpg";
import structuresPic from "../gallery/structures-workday.jpg";


const images = [
  pic1,
  pic2,
  pic3,
  pic4,
  pic5,
  levitationPic,
  levitationPic2,
  structuresPic,
];


const Hero = () => {
  const [backgroundIndex, setBackgroundIndex] = useState(0);

  const backgrounds = [
    `url(${groupPic})`,
    `url(${ehwPic})`
  ];

  const toggleBackground = () => setBackgroundIndex(prev => (prev + 1) % backgrounds.length);

  const scrollToMission = () => {
    document.getElementById("mission")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={backgroundIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: backgrounds[backgroundIndex]
          }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 z-0" />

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
        <Button 
          asChild
          className="mt-10 border-2 border-white text-white bg-transparent hover:bg-white hover:text-black transition-colors px-8 py-4 text-lg font-sans"
        >
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSfV9aM4GG5WC4rZ14yLJHp-2a-lc8knDPkr4lhoQI5UnenOkA/viewform?usp=header" target="_blank" rel="noopener noreferrer"> 
            Fall 2025 Interest Form
          </a>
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
    <section className="bg-black text-white px-4 mb-20 font-sans">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 font-heading">
          Gallery
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((src, i) => (
            <div
              key={i}
              className="group overflow-hidden rounded-xl border border-gray-700 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <img
                src={src}
                alt={`Gallery Image ${i + 1}`}
                className="w-full h-48 object-cover transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
