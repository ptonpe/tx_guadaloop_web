import React from "react";
import { Timeline } from "./timeline";

// Import images
import Furioso1 from '@/gallery/Furioso1.png';
import Furioso2 from '@/gallery/Furioso2.png';
import Furioso3 from '@/gallery/Furioso3.jpeg';
import GenII1 from '@/gallery/GENII_1.png';
import GenII2 from '@/gallery/GENII_2.jpeg';
import GenII3 from '@/gallery/GENII_3.png';
import GenIV1 from '@/gallery/GENIV (1).png';
import GenIV2 from '@/gallery/GENIV (2).png';
import GenIV3 from '@/gallery/GENIV_3.jpeg';
import GenIV4 from '@/gallery/GENIV_4.png';
import Hermes1 from '@/gallery/Hermes (1).jpeg';
import Hermes2 from '@/gallery/Hermes (2).jpeg';
import Hermes3 from '@/gallery/Hermes (3).jpeg';
import Hermes4 from '@/gallery/Hermes (4).jpeg';
import Hermes5 from '@/gallery/Hermes (5).jpeg';
import HermesMain from '@/gallery/Hermes.jpeg';

export default function TimelineDemo() {
  const data = [
    {
      title: "2017-2020",
      content: (
        <div className="text-white">
          <p className="mb-4 text-base md:text-lg font-medium text-blue-400" style={{ fontSize: "2.5rem" }}>
            Furiosa
          </p>
          <ul className="space-y-2 text-base md:text-lg">
            <li>&bull; First iteration of "Hyperloop Pod"</li>
            <li>&bull; Fully mechanical featuring Pneumatic Air Bearings for levitation</li>
            <li>&bull; Clamped hub motor along a Metal I-Beam track for propulsion</li>
            <li>&bull; Won the SpaceX Innovation Award</li>
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <img 
              src={Furioso1} 
              alt="Furiosa pod design" 
              className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_RGBA(34,42,53,0.06),_0_1px_1px_RGBA(0,0,0,0.05),_0_0_0_1px_RGBA(34,42,53,0.04),_0_0_4px_RGBA(34,42,53,0.08),_0_16px_68px_RGBA(47,48,55,0.05),_0_1px_0_RGBA(255,255,255,0.1)_inset] md:h-44 lg:h-60" 
            />
            <img 
              src={Furioso2} 
              alt="Furiosa pod in action" 
              className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_RGBA(34,42,53,0.06),_0_1px_1px_RGBA(0,0,0,0.05),_0_0_0_1px_RGBA(34,42,53,0.04),_0_0_4px_RGBA(34,42,53,0.08),_0_16px_68px_RGBA(47,48,55,0.05),_0_1px_0_RGBA(255,255,255,0.1)_inset] md:h-44 lg:h-60" 
            />
          </div>
        </div>
      )
    },
    {
      title: "2021-2022",
      content: (
        <div className="text-white">
          <p className="mb-4 text-base md:text-lg font-medium text-blue-400" style={{ fontSize: "2.5rem" }}>
            Generation II
          </p>
          <ul className="space-y-2 text-base md:text-lg">
            <li>&bull; First touch of mag-lev implementation through a N-52 Halbach Array for levitation</li>
            <li>&bull; Began exploring the realm of Linear Induction Motors (LIM) to propel our pod</li>
            <li>&bull; Served as the transition point between mechanical and mag-lev</li>
          </ul>
          <div className="mt-6 grid grid-cols-3 gap-4">
            <img 
              src={GenII1} 
              alt="Generation II design" 
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-32 lg:h-40" 
            />
            <img 
              src={GenII2} 
              alt="Generation II prototype" 
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-32 lg:h-40" 
            />
            <img 
              src={GenII3} 
              alt="Generation II testing" 
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-32 lg:h-40" 
            />
          </div>
        </div>
      )
    }, {
      title: "2022-2024",
      content: (
        <div className="text-white">
          <p className="mb-4 text-base md:text-lg font-medium text-blue-400" style={{ fontSize: "2.5rem" }}>
            Hermes
          </p>
          <ul className="space-y-2 text-base md:text-lg">
            <li>&bull; Was the design that integrated full scale mag-lev systems into braking with a custom track</li>
            <li>&bull; Featured an upside down U-Channel track</li>
            <li>&bull; LIM for propulsion and Permanent magnetic yokes for levitation (Hybrid electromagnetic solution)</li>
          </ul>
          <div className="mt-6">
        <img 
          src={HermesMain} 
          alt="Hermes full pod design" 
          className="w-full rounded-xl object-cover shadow-lg h-48 md:h-64 lg:h-80" 
        />
      </div>

      {/* Secondary images grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-4">
          <img 
            src={Hermes1} 
            alt="Hermes track system" 
            className="w-full h-40 md:h-48 rounded-lg object-cover shadow-md" 
          />
         
        </div>
        <div className="space-y-4">
          <img 
            src={Hermes3} 
            alt="Hermes propulsion system" 
            className="w-full h-40 md:h-48 rounded-lg object-cover shadow-md" 
          />
          
        </div>
        <div className="space-y-4">
          <img 
            src={Hermes5} 
            alt="Hermes prototype" 
            className="w-full h-40 md:h-48 rounded-lg object-cover shadow-md" 
          />
         
        </div>
      </div>
    </div>
      )
    },
    {
      title: "2024-2026",
      content: (
        <div className="text-white">
          <p className="mb-4 text-base md:text-lg font-medium text-blue-400" style={{ fontSize: "2.5rem" }}>
            Generation IV
          </p>
          <ul className="space-y-2 text-base md:text-lg">
            <li>&bull; Taking the evolution of design in Hermes and making it more applicable and structurally feasible</li>
            <li>&bull; Main feature is a mechanical bogie system to stabilize our pod from EM vibrations and feedback</li>
            <li>&bull; Helps stabilize pod from environmental stresses by absorbing shock and perturbations</li>
            <li>&bull; Implementing a fluid cooling system to assist our LIM for propulsion</li>
            <li>&bull; New track redesign into a right-side up U-Channel shape.</li>
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img 
                src={GenIV1} 
                alt="Generation IV design 1" 
                className="w-full rounded-lg object-cover shadow-md h-32 md:h-40 lg:h-48" 
              />
              <img 
                src={GenIV2} 
                alt="Generation IV design 2" 
                className="w-full rounded-lg object-cover shadow-md h-32 md:h-40 lg:h-48" 
              />
            </div>
            <div className="space-y-4">
              <img 
                src={GenIV3} 
                alt="Generation IV prototype" 
                className="w-full rounded-lg object-cover shadow-md h-32 md:h-40 lg:h-48" 
              />
              <img 
                src={GenIV4} 
                alt="Generation IV testing" 
                className="w-full rounded-lg object-cover shadow-md h-32 md:h-40 lg:h-48" 
              />
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Our Journey</h2>
        <Timeline data={data} />
      </div>
    </div>
  );
}