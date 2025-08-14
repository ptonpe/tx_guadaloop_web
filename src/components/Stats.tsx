
import React from 'react';
import timeline from "../gallery/guadaloop-timeline.png";

const Stats = () => {
  return (
    <section id="stats" className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187863213-d1bcbaae3fa3')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="container mx-auto px-4 z-10">
        <div className="flex justify-center">
          <div className="bg-black/30 backdrop-blur-sm p-1 rounded-lg border border-white/10 max-w-4xl">
            <img 
              src={timeline} 
              alt="Guadaloop Timeline" 
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
