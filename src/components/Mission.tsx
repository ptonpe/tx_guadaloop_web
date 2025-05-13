import React from 'react';
import { RocketIcon, AtomIcon, BrainCircuitIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import video from "../../src/OCVideo.731558474.655356.mp4";


const Mission = () => {
  return (
    <section id="mission" className="relative py-24 px-4 bg-black text-white">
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
          {["Innovation", "Sustainability", "Education"].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-[#111] p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{item}</h3>
              <p className="text-gray-400">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat.</p>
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
    </section>
  );
};

export default Mission;
