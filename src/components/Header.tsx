import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import guad_logo from "../../public/guad_logo.png";
import { Link, useLocation } from "react-router-dom";
import { usePostHogTracking } from "@/hooks/usePostHogTracking"; // <- your hook

const Header = () => {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { trackEvent, trackExternalLink } = usePostHogTracking();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowHeader(currentScrollY < 50 || currentScrollY < lastScrollY);
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // close mobile menu on route change
  useEffect(() => {
    if (mobileOpen) setMobileOpen(false);
  }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  const links = [
    "Leadership",
    "Engineering",
    "Business",
    "Research",
    "Sponsors",
    "Press+Events",
    "Blogs"
  ];

  const handleNavClick = (section: string, where: "desktop" | "mobile") => {
    trackEvent("nav_link_clicked", {
      section,
      where,
      path_to: `/${section}`,
    });
  };

  const handleLogoClick = () => {
    trackEvent("logo_clicked", { where: "header" });
  };

  const handleMenuToggle = (open: boolean) => {
    setMobileOpen(open);
    trackEvent("mobile_menu_toggled", { open });
  };

  const handleJoinClick = () => {
    trackEvent("cta_clicked", {
      cta: "join_us",
      placement: "header",
      target: "linktr.ee/txguadaloop",
    });
    window.open("https://linktr.ee/txguadaloop", "_blank", "noopener,noreferrer");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-black backdrop-blur-md transition-transform duration-500 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" onClick={handleLogoClick} aria-label="Go home">
            <img src={guad_logo} alt="Guadaloop Logo" className="w-14 h-auto" />
          </Link>

          {/* desktop nav */}
          <nav className="hidden md:flex space-x-8">
            {links.map((section) => (
              <Link
                key={section}
                to={`/${section}`}
                onClick={() => handleNavClick(section, "desktop")}
                className="relative text-gray-300 font-heading hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                {section.replace("+", " & ").replace(/\b\w/g, (c) => c.toUpperCase())}
              </Link>
            ))}
          </nav>

          {/* mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => handleMenuToggle(!mobileOpen)}
              className="text-white focus:outline-none"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* desktop button */}
          <div className="hidden md:block">
            <Button
              variant="outline"
              className="border-white text-white bg-transparent hover:text-black transition-colors"
              onClick={handleJoinClick}
            >
              Join Us
            </Button>
          </div>
        </div>

        {/* mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden flex flex-col items-center gap-4 pb-4 text-gray-300">
            {links.map((section) => (
              <Link
                key={section}
                to={`/${section}`}
                onClick={() => handleNavClick(section, "mobile")}
                className="hover:text-white transition-colors"
              >
                {section.replace("+", " & ").replace(/\b\w/g, (c) => c.toUpperCase())}
              </Link>
            ))}
            <Button
              variant="outline"
              className="border-white text-white bg-transparent hover:text-black transition-colors w-32"
              onClick={handleJoinClick}
            >
              Join Us
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;