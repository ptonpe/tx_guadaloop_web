import React, { useEffect, useId, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  PiggyBank,
  PackageSearch,
  Sparkles,
  BarChart3,
  ChevronRight,
} from "lucide-react";
import businessPic from "../gallery/business-background.jpg";
import internalDevImage from "../gallery/internal-dev.jpg";

const TEAMS = [
  {
    id: "internal",
    label: "Internal Dev",
    blurb:
      "Enhancing the organizational structure using analytics to draw actionable ideas, develop the website, manage competition logistics, and plan events.",
    bullets: [
      "Professional Development Events",
      "Project Management",
      "Competition Logistics",
    ],
    icon: BarChart3,
    image: internalDevImage,
  },
  {
    id: "analytics",
    label: "Analytics",
    blurb:
      "Back up research efforts with data analysis and visualization focusing on pod financials and logisitics.",
    bullets: [
      "LLM Fine-Tuning",
      "Website Development",
      "Research Web Scraping",
      "Model Dashboards",
    ],
    icon: BarChart3,
    image: "/images/internal-showcase.png",
  },
  {
    id: "media",
    label: "Media",
    blurb:
      "Manage the organization's external communication channels and media presence.",
    bullets: [
      "Videography & Photography",
      "Clothing Design & Branding",
      "Press Releases",
      "News Outlet Coordination",
    ],
    icon: Camera,
    image: "/images/media-showcase.png",
  },
  {
    id: "fundraising",
    label: "Fundraising",
    blurb:
      "Develop and implement strategies to secure funding for the hyperloop project.",
    bullets: [
      "Sponsorship Acquisition",
      "Pitch Decks",
      "Networking Events",
      "Grant Writing & Crowdfunding",
    ],
    icon: PiggyBank,
    image: "/images/fundraising-showcase.png",
  },
  {
    id: "procurement",
    label: "Procurement",
    blurb:
      "Manage the sourcing and acquisition of engineering materials and equipment for project timelines.",
    bullets: [
      "Cross-Functional with Engineering",
      "Cost Optimization",
      "Supplier Negotiation",
    ],
    icon: PackageSearch,
    image: "/images/procurement-showcase.png",
  },
] as const;

const cx = (...xs: Array<string | false | undefined>) => xs.filter(Boolean).join(" ");

export default function BusinessTeams() {
  const id = useId();
  const [active, setActive] = useState<(typeof TEAMS)[number]["id"]>("internal");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      const i = TEAMS.findIndex((t) => t.id === active);
      setActive(TEAMS[(i + 1) % TEAMS.length].id);
    }, 7500);
    return () => clearInterval(t);
  }, [active, paused]);

  const activeTeam = useMemo(() => TEAMS.find((t) => t.id === active)!, [active]);

  return (
    <section
      className="relative isolate bg-gradient-to-b from-black via-zinc-900 to-black text-white py-24 px-6 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-labelledby={`${id}-title`}
    >
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{
          backgroundImage: `url(${businessPic})`
        }}
      />
      <div className="absolute inset-0 bg-black/80" />
      
      <GridBackdrop />

      {/* Content */}
      <div className="relative z-10">
        <div className="text-center mb-12">
          <motion.h2
            id={`${id}-title`}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white font-heading"
          >
            Business Teams
          </motion.h2>
          <p className="text-white/70 mt-3 text-lg">
            the strategy, media, and operations behind the pod.
          </p>
        </div>

      <nav
        className="mx-auto flex w-full max-w-3xl items-center justify-center gap-2 rounded-full bg-white/5 p-2 backdrop-blur"
        role="tablist"
        aria-label="Business teams"
      >
        {TEAMS.map((t) => (
          <TabPill
            key={t.id}
            active={active === t.id}
            onClick={() => setActive(t.id)}
            icon={<t.icon className="h-4 w-4" aria-hidden />}
            label={t.label}
          />
        ))}
      </nav>

      <div className="mx-auto mt-12 grid w-full max-w-7xl grid-cols-1 gap-8 md:grid-cols-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45 }}
            className="relative rounded-2xl bg-zinc-950/70 p-8 shadow-2xl ring-1 ring-white/10 backdrop-blur-lg"
          >
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white/10 p-2 ring-1 ring-white/15">
                <activeTeam.icon className="h-6 w-6" aria-hidden />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white/90">
                  {activeTeam.label}
                </h3>
                <p className="mt-2 text-white/70">{activeTeam.blurb}</p>
              </div>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {activeTeam.bullets.map((b) => (
                <li
                  key={b}
                  className="group inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/80"
                >
                  <Sparkles className="h-3.5 w-3.5 opacity-70" aria-hidden />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={`img-${active}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="relative"
          >
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 shadow-2xl md:h-[24rem]">
              {activeTeam.image && typeof activeTeam.image === 'string' && activeTeam.image.startsWith('/images/') ? (
                <div className="flex items-center justify-center h-full text-center text-white/60">
                  <div>
                    <p className="text-lg font-medium">Stay tuned for photos</p>
                    <p className="text-sm mt-2">Coming soon...</p>
                  </div>
                </div>
              ) : (
                <img
                  src={activeTeam.image}
                  alt={`${activeTeam.label} team showcase`}
                  className="h-full w-full object-cover"
                />
              )}
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      </div>
    </section>
  );
}

function TabPill({
  active,
  onClick,
  label,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cx(
        "relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
        active ? "text-black" : "text-white/85 hover:text-white"
      )}
    >
      {active && (
        <motion.span
          layoutId="pill"
          className="absolute inset-0 rounded-full bg-white shadow"
          transition={{ type: "spring", stiffness: 500, damping: 40 }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {icon}
        {label}
      </span>
    </button>
  );
}

function GridBackdrop() {
  return (
    <svg
      aria-hidden
      className="absolute inset-0 -z-20 h-full w-full opacity-[0.08]"
    >
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}
