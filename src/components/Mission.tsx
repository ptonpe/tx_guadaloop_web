import React from 'react';
import { RocketIcon, AtomIcon, BrainCircuitIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import video from "../../src/OCVideo.731558474.655356.mp4";

import lockheedMartin from "../logos/lockheed-logo.png";
import glovo from "../logos/glovo-logo.png";
import vrbo from "../logos/vrbo-logo.png";
import tesla from "../logos/tesla-logo.png";
import amazon from "../logos/amazon-logo.png";
import ford from "../logos/ford-logo.png";
import jpl from "../logos/jpl-logo.png";
import deloitte from "../logos/deloitte-logo.png";
import apple from "../logos/apple-logo.png";
import microsoft from "../logos/msft-logo.png";
import spacex from "../logos/spacex-logo.png";
import honda from "../logos/honda-logo.png";
import toyota from "../logos/toyota-logo.png";
import exxon from "../logos/exxon-logo.png";
import mitMediaLab from "../logos/mit-logo.png";
import txDot from "../logos/txdot-logo.png";
import google from "../logos/google-log.png";
import gm from "../logos/gm-logo.png";
import mckinsey from "../logos/mckinsey-logo.png";
import magicLeap from "../logos/magic-leap-logo.png";
import ibm from "../logos/ibm-logo.png";
import caterpillar from "../logos/caterpillar-logo.png";
import siemens from "../logos/siemens-logo.png";
import jpmc from "../logos/jpmc-logo.webp";

const companies = [
  { name: "Glovo", img: glovo },
  { name: "Vrbo", img: vrbo },
  { name: "Tesla", img: tesla },
  { name: "Amazon", img: amazon },
  { name: "Ford", img: ford },
  { name: "NASA Jet Propulsion Laboratory", img: jpl },
  { name: "Deloitte", img: deloitte },
  { name: "Apple", img: apple },
  { name: "Lockheed Martin", img: lockheedMartin },
  { name: "Microsoft", img: microsoft },
  { name: "SpaceX", img: spacex },
  { name: "Honda", img: honda },
  { name: "Toyota", img: toyota },
  { name: "Exxon", img: exxon },
  { name: "MIT Media Lab", img: mitMediaLab },
  { name: "Texas Department of Transportation", img: txDot },
  { name: "Google", img: google },
  { name: "GM", img: gm },
  { name: "McKinsey & Company", img: mckinsey },
  { name: "Magic Leap", img: magicLeap },
  { name: "IBM", img: ibm },
  { name: "Caterpillar", img: caterpillar },
  { name: "Siemens", img: siemens },
  { name: "JPMC", img: jpmc},
];



function LogoCarousel({ companies, speed = 40 }) {
  const logos = [...companies, ...companies];
  return (
      <div className="w-full overflow-x-hidden py-10 select-none bg-zinc-950/80 shadow-2xl">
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
                          className="flex items-center justify-center w-48 h-32 transition-all duration-200 "
                      // no border, no shadow, bg same as carousel
                      >
                          <img
                              src={s.img}
                              className="max-h-28 max-w-[200px] object-contain "
                              draggable={false}
                          />
                      </motion.div>
                      
                  </div>
              ))}
          </motion.div>
      </div>
  );
}
const Mission = () => {
  return (
    <section id="mission" className="relative py-24 px-4 bg-black text-white font-heading">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 bg-repeat" />
      <div className="relative max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Our Mission
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg max-w-3xl mx-auto text-gray-300"
        >
          Innovating transportation with prototype hyperloop technology. Join us in revolutionizing how we move goods and people.
        </motion.p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              title: "Innovation", 
              description: "Fusing vision and engineering to propel hyperloop technology forward."
            },
            { 
              title: "Sustainability", 
              description: "Zero emissions, maximum speed, transport without compromise."
            },
            { 
              title: "Education", 
              description: "Empowering the next generation of engineers through hands-on experience and collaborative learning"
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-[#111] p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Video Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-center "></h2>
          <div className="flex justify-center">
            <video
              width="660"
              height="415"
              controls
              className="rounded-lg"
            >
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
        
      </div>
      <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-center mt-20 font-heading"
        >
          Placement
        </motion.h2>

        <div className="max-w-10xl mx-auto">
                <LogoCarousel companies={companies} speed={60} />
        </div>
    </section>
  );
};

export default Mission;
