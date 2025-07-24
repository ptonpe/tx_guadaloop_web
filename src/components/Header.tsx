import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import guad_logo from "../../public/guad_logo.png";
import { Link } from "react-router-dom";

const Header = () => {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowHeader(currentScrollY < 50 || currentScrollY < lastScrollY);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-black backdrop-blur-md transition-transform duration-500 ${showHeader ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="text-white font-bold text-xl">
            <Link to="/">
            <img src={guad_logo} alt="Guadaloop Logo" className="absolute top-4 left-4 w-14 h-auto" />
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
              {["Leadership", "Engineering", "Business", "Research", "Sponsors", "Press+Events"].map((section, idx) => (
              <a
                key={idx}
                href={`${section}`}
                className="relative text-gray-300 font-heading hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                {section.replace("+", " & ").replace(/\b\w/g, c => c.toUpperCase())}
              </a>
            ))}
          </nav>
          <Button variant="outline" className="border-white text-white bg-transparent hover:text-black transition-colors" onClick={() => window.open("https://linktr.ee/txguadaloop")}>
            Join Us
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
