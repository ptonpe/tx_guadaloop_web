import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const tabs = [
  { id: 'internal', label: 'Internal Dev' },
  { id: 'media', label: 'Media' },
  { id: 'fundraising', label: 'Fundraising' },
  { id: 'procurement', label: 'Procurement' },
];

const Business = () => {
  const [activeTeam, setActiveTeam] = useState('internal');

  useEffect(() => {
    const interval = setInterval(() => {
      const currentIndex = tabs.findIndex(tab => tab.id === activeTeam);
      const nextIndex = (currentIndex + 1) % tabs.length;
      setActiveTeam(tabs[nextIndex].id);
    }, 8000);
    return () => clearInterval(interval);
  }, [activeTeam]);

  return (
    <section className="bg-gradient-to-b from-black via-zinc-900 to-black text-white py-24 px-6">
      <div className="text-center mb-12">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          className="text-4xl font-semibold tracking-wide text-white/90"
        >
          Business Teams
        </motion.h2>
        <p className="text-gray-400 mt-3 text-lg">The strategy, media, and ops behind the pod.</p>
      </div>

      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTeam(tab.id)}
            className={`px-6 py-2 rounded-full transition-all duration-300 backdrop-blur-md ${
              activeTeam === tab.id ? 'bg-white text-black font-semibold shadow' : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative min-h-[25rem] rounded-xl overflow-hidden shadow-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTeam}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-12 items-center p-8 bg-zinc-950/70 backdrop-blur-lg rounded-xl"
          >
            <div>
              {activeTeam === 'internal' && (
                <>
                  <h3 className="text-2xl font-semibold mb-2 text-white/90">Internal Development</h3>
                  <p className="text-gray-300 mb-4">
                  Enhancing the organizational structure using analytics to draw actionable ideas, develop the website, manage competition logistics, and plan events.
                  </p>
                  <ul className="text-sm text-white/80 space-y-1 list-disc pl-5">
                    <li>Professional Development Events</li>
                    <li>Project Management</li>
                    <li>Website Development</li>
                    <li>Analytics</li>
                    <li>Competition Logistics</li>
                  </ul>
                </>
              )}
              {activeTeam === 'media' && (
                <>
                  <h3 className="text-2xl font-semibold mb-2 text-white/90">Media</h3>
                  <p className="text-gray-300 mb-4">
                    Managing the organization's external communication channels and media presence.
                  </p>
                  <ul className="text-sm text-white/80 space-y-1 list-disc pl-5">
                    <li>Videography & Photography</li>
                    <li>Clothing Design & Branding</li>
                    <li>Press Releases</li>
                    <li>News Outlet Coordination</li>
                  </ul>
                </>
              )}
              {activeTeam === 'fundraising' && (
                <>
                  <h3 className="text-2xl font-semibold mb-2 text-white/90">Fundraising</h3>
                  <p className="text-gray-300 mb-4">
                  Develop and implement strategies to secure funding for the hyperloop project.
                  </p>
                  <ul className="text-sm text-white/80 space-y-1 list-disc pl-5">
                    <li>Sponsorship Acquisition</li>
                    <li>Pitch Decks</li>
                    <li>Networking Events</li>
                    <li>Grant Writing & Crowdfunding</li>
                  </ul>
                </>
              )}
              {activeTeam === 'procurement' && (
                <>
                  <h3 className="text-2xl font-semibold mb-2 text-white/90">Procurement</h3>
                  <p className="text-gray-300 mb-4">
                  Manage the sourcing and acquisition of engineering materials and equipment for project timelines
                  </p>
                  <ul className="text-sm text-white/80 space-y-1 list-disc pl-5">
                    <li>Cross-Functional with Engineering</li>
                    <li>Cost Optimization</li>
                    <li>Supplier Negotiation</li>
                  </ul>
                </>
              )}
            </div>

            <motion.img
              key={`img-${activeTeam}`}
              src={`/images/${activeTeam}-showcase.png`}
              alt={`${activeTeam} image`}
              className="rounded-xl w-full h-64 object-cover shadow-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Business;
