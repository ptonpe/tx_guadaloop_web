export type BlogSection = {
  title?: string;
  body: string[];
  callout?: string;
  image?: {
    src: string;
    alt: string;
  };
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  author: string;
  publishedAt: string;
  excerpt: string;
  readingTime: string;
  coverImage?: string;
  tags: string[];
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    id: "strategic-base-stations",
    slug: "strategic-base-stations",
    title:
      "The Strategic Importance of Base Stations and Communication Systems within Hyperloops",
    author: "Texas Guadaloop",
    publishedAt: "2025-11-03T00:00:00.000Z",
    excerpt:
      "Communication reliability is the thin line between safe hyperloop operations and catastrophic failure, which is why we are obsessed with how base stations knit pods and the control room together.",
    readingTime: "2 min read",
    coverImage:
      "https://images.unsplash.com/photo-1482192597420-4817fdd7e8b0?auto=format&fit=crop&w=1600&q=80",
    tags: ["Communications", "Operations", "Systems"],
    sections: [
      {
        body: [
          "One of the critical components of managing a hyperloop system where one track will likely be occupied by many pods is the intercommunication between pods and a hyperloop control station. Communication, particularly in a risk prone area such as that within a hyperloop tube which is depressurized to around 100Pa (the same pressure 50km above sea level!) is critical to avoid catastrophe and keep the transport running smoothly."
        ],
      },
      {
        body: [
          "The research paper Guidelines and Feasibility of Base Station Deployment for Hyperloop Communications by Jeongtak Kim Hyoil Kim attempts to fill a gap in this communication systems research particularly involving the high speeds associated with hyperloop pods as well as interference within the tube with other high speed hyperloop pods. Their ideas revolve around the idea of base stations, wireless communication hubs located within the tube at regular intervals which are then connected to a wired communication system external to the tube converging at a single hyperloop command center. This form of communication system encourages robustness and contingency which is what a hyperloop system requires in order to maintain safety of the passengers and keep multiple pods running in the same tube concurrently."

        ],
      },
      {
        body: [
          "One critical point the authors bring up involving base stations and the various hyperloop pods is the importance of synchronizing the arrival and departure of terminals for multiple pods within the hyperloop tube. In order to prevent interference with two pods attempting to communicate with the same base station, it is important that no two pods occupy the same base station at once which requires the synchronization of the movement of the various pods within a hyperloop network. The authors explore multiple scenarios for how this might be accomplished including variations of a system involving accelerating under the range of the home terminal where connectivity will remain with the station a given pod is departing from. Under this system, a given pod would use antennas located towards the rear of the pod to communicate with the base station until accelerated to maximum speed where communications would then switch to antennas located towards the front of the pod until a pod goes directly over a base station. Then the pod switches communication back to the rear repeating the cycle until a destination is reached."
        ],
      },
      {
        body: [
          "One important addition the authors mention is the use of IOT sensors integrated along the track to relay critical information on the pressure, temperature, and whether a given pod has reached a certain point along the track which can be seamlessly wired into base stations providing a feasible system to provide a central command center synchronized data points along the entirety of the hyperloop track. Such sensors could be repeated in a tiling fashion around the placement of each base station which ensures constant connectivity. Maintaining a holistic view of not only the internals of a pod but also the track and tube itself is key in detecting early warning signs of potential accidents such as depressurization and allowing for rapid responses to such accidents where speed at the order of milliseconds is required to save lives."

        ],
      },
    ],
  },
  {
    id: "pathfinding-beyond-maps",
    slug: "pathfinding-beyond-maps",
    title: "Pathfinding Beyond Maps: Lessons from Gaming AI for Hyperloop Design",
    author: "Texas Guadaloop",
    publishedAt: "2024-11-02T00:00:00.000Z",
    excerpt:
      "Gaming AI uses the same A* fundamentals we lean on for hyperloop routing, and digging into its optimizations is reshaping how we architect our map data, heuristics, and memory strategy.",
    readingTime: "3 min read",
    coverImage:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80",
    tags: ["AI", "Routing", "Research"],
    sections: [
      {
        body: [
          "A* does more than find a single optimal path for a hyperloop route. Xiao Cui and Hao Shi's \"A*-based Pathfinding in Modern Computer Games\" shows how the algorithm underpins everything from RTS armies to FPS bots, and the optimizations translate directly to our corridor planning.",
        ],
      },
      {
        title: "Optimizing the Search Space",
        body: [
          "Every virtual world uses an underlying data structure, and optimizing that structure trims A*. For Guadaloop, that means representing roads, rivers, and restricted areas in a way that limits the number of nodes we expose to the solver, cutting compute time dramatically.",
        ],
      },
      {
        title: "Hierarchical Approaches and NavMesh Lessons",
        body: [
          "Hierarchical Pathfinding A* (HPA*) abstracts routes into layers--cities, neighborhoods, and finally streets--so the algorithm operates at the right resolution. Even though we're not building polygon navmeshes, the idea of mapping \"walkable\" areas inspires how we encode environmental constraints.",
        ],
      },
      {
        title: "Memory and Heuristic Tuning",
        body: [
          "Directional heuristics and IDA*-style thresholds prevent the algorithm from exploring lateral nodes that never help the pod. Iterating on our heuristic is essential because our costs include more than straight-line distance; they factor policy, environment, and engineering tolerances.",
        ],
      },
      {
        body: [
          "From Age of Empires to Civilization V, the authors catalog how A* scales when only a few agents move at once--a perfect mirror for our single-pod routing model. These lessons give us levers to trim complexity before we ever simulate the next corridor.",
        ],
      },
    ],
  },
  {
    id: "directional-search-a-star",
    slug: "directional-search-a-star",
    title: "How Directional Search A* Improves Efficiency and Smoothness",
    author: "Texas Guadaloop",
    publishedAt: "2024-11-01T00:00:00.000Z",
    excerpt:
      "Directional Search A* tackles classic shortcomings of A*, smoothing harsh turns, biasing progress toward the goal, and shedding redundant nodes so the solver spends cycles where they matter.",
    readingTime: "3 min read",
    coverImage:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
    tags: ["Algorithms", "Simulation", "Routing"],
    sections: [
      {
        body: [
          "The paper \"A route planning for oil sample transportation based on improved A* algorithm\" resonated because standard A* leaves us with sharp corners, weak directional cues, and enormous node expansions. Directional Search A* counters each issue with focused upgrades.",
        ],
      },
      {
        title: "Angle Improvements",
        body: [
          "Instead of letting the algorithm zigzag, the improved approach rewards obtuse turns and penalizes abrupt direction changes. That emphasis on angular continuity aligns perfectly with hyperloop guideways that cannot tolerate aggressive curvature.",
        ],
      },
      {
        title: "Distance and Direction Bias",
        body: [
          "By refining the distance function to favor nodes that move toward the destination vector, the algorithm reduces lateral wanderings. Fewer irrelevant branches mean faster decisions, especially when pods must keep momentum in a tube.",
        ],
      },
      {
        title: "Suppressing Redundant Nodes",
        body: [
          "The method discourages exploring branches that never influence the final geometry and even prunes unnecessary intermediate nodes afterward. It keeps the frontier lean and the resulting path clean.",
        ],
      },
      {
        title: "Adaptive Step Size",
        body: [
          "Dynamic step sizing lets the algorithm take big strides in open terrain but shrink steps near obstacles, balancing precision with throughput. For Guadaloop it means we can keep search time manageable without sacrificing safety.",
        ],
      },
    ],
  },
  {
    id: "detecting-pressure-leakages",
    slug: "detecting-pressure-leakages",
    title: "Detecting Pressure Leakages in Hyperloop Pods Using Acoustic Emission Signals",
    author: "Texas Guadaloop",
    publishedAt: "2024-10-29T00:00:00.000Z",
    excerpt:
      "Acoustic emission sensing paired with adaptive SVD filtering could give hyperloop pods a proactive leak-detection layer that reacts long before pressure sensors notice trouble.",
    readingTime: "2 min read",
    coverImage:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
    tags: ["Safety", "Operations", "Sensors"],
    sections: [
      {
        body: [
          "Traditional leak detection waits for pressure to drop, which can be too late at hyperloop speeds. AE sensors capture the ultrasonic signatures of gas escaping, letting us detect issues before cabin instrumentation reacts.",
        ],
      },
      {
        body: [
          "Liu et al.'s \"Pressure vessel leakage detection method based on online acoustic emission signals\" outlines a system that converts AE signals into electrical data via piezoelectric detectors, enabling online and real-time monitoring.",
        ],
      },
      {
        body: [
          "Raw AE data is noisy--vibrations, turbulence, and passenger activity all mix together--so the paper relies on Singular Value Decomposition (SVD) and Adaptive SVD to isolate meaningful features. Those filters continually adapt to changing noise profiles.",
        ],
      },
      {
        body: [
          "For Guadaloop, mounting AE sensors along the hull and fusing them with SVD pipelines could keep operators aware of hull integrity. It's still early research, but the proactive nature of AE sensing is worth integrating with our safety stack.",
        ],
      },
    ],
  },
  {
    id: "environmental-social-fragmentation",
    slug: "environmental-social-fragmentation",
    title:
      "Faster Than Trains, But Harder to Cross: The Environmental and Social Fragmentation of Hyperloop System",
    author: "Texas Guadaloop",
    publishedAt: "2024-10-27T00:00:00.000Z",
    excerpt:
      "Hyperloop may eliminate noise and tailpipe emissions, yet the sealed tube risks carving physical and social barriers unless we design crossings and grade separations intentionally.",
    readingTime: "3 min read",
    coverImage:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80",
    tags: ["Sustainability", "Policy", "Community"],
    sections: [
      {
        body: [
          "Hyperloop promises 700 km/h travel, but Milewicz et al.'s research on rail sustainability reminds us that environmental impact extends beyond emissions. Traditional rail struggles with noise, greenhouse gases, and habitat fragmentation; hyperloop fixes the first two but could worsen the third.",
        ],
      },
      {
        title: "Fragmentation Concerns",
        body: [
          "A 12-foot-diameter airtight tube blocks wildlife movement more completely than conventional rail because there are no natural level crossings. Without mitigation, it becomes a concrete wall slicing ecosystems and neighborhoods apart.",
        ],
      },
      {
        title: "Human Parallels",
        body: [
          "Austin's I-35 shows how transportation corridors harden socioeconomic lines. A surface-level hyperloop, if left unchecked, could replicate that dynamic by separating communities under the guise of progress.",
        ],
      },
      {
        title: "Design Responses",
        body: [
          "Below-grade alignments in dense areas, elevated tubes on columns in urban corridors, and wildlife overpasses in rural regions can restore permeability. Grade separation is not just an engineering detail--it's a social and ecological commitment.",
        ],
      },
    ],
  },
  {
    id: "noah-concept",
    slug: "noah-concept",
    title: "The NOAH Concept Integrated by Hyperloop",
    author: "Texas Guadaloop",
    publishedAt: "2024-10-22T00:00:00.000Z",
    excerpt:
      "Matteo Riviera's NOAH concept reframes hyperloop as the backbone of an autonomous energy-and-transport network, not just a faster train.",
    readingTime: "2 min read",
    coverImage:
      "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=1600&q=80",
    tags: ["Energy", "Strategy", "Innovation"],
    sections: [
      {
        body: [
          "Transportation still consumes nearly a third of Europe's energy, with 90% pulled from fossil fuels. Riviera's thesis compares high-speed trains and hyperloop performance, while layering in cost, maintenance, environmental impact, and safety analyses.",
        ],
      },
      {
        title: "Efficiency Findings",
        body: [
          "The near-zero-pressure tube slashes drag, making hyperloop the most energy-efficient option in the simulated 500 km scenario. Regenerative braking can recover roughly half of the energy, reducing net draw.",
        ],
      },
      {
        title: "Enter the NOAH Concept",
        body: [
          "Network Operator Autonomous Hyperloop (NOAH) fuses transport, renewable generation, and grid-balancing capabilities. Instead of an isolated system, hyperloop becomes an energy ecosystem that can buffer local grids.",
        ],
      },
      {
        body: [
          "Riviera argues that producing more renewables alone is insufficient; demand reduction and energy synergy must progress in lockstep. NOAH demands reliability and maintainability to be built in from day one.",
        ],
      },
    ],
  },
  {
    id: "life-cycle-hyperloop",
    slug: "life-cycle-hyperloop",
    title: "A Life Cycle Look at Hyperloop Sustainability",
    author: "Texas Guadaloop",
    publishedAt: "2024-10-06T00:00:00.000Z",
    excerpt:
      "Energy and Emissions Analysis of the Hyperloop Transportation System breaks operating energy into propulsion and vacuum loads, revealing where sustainability claims hold up--and where they don't.",
    readingTime: "2 min read",
    coverImage:
      "https://images.unsplash.com/photo-1469478718861-1891d1b1f70b?auto=format&fit=crop&w=1600&q=80",
    tags: ["Sustainability", "Energy", "Research"],
    sections: [
      {
        body: [
          "Much of hyperloop's marketing touts green performance, yet design data remains secretive. The referenced paper lays out formulas for propulsion energy (acceleration, cruise, braking) alongside vacuum energy (pumping, air removal, airlocks).",
        ],
      },
      {
        body: [
          "Running those equations on Mumbai-Pune, Dubai-Abu Dhabi, and Chicago-Pittsburgh routes shows how geography changes outcomes. Vacuum pumping dominates operating energy, accounting for nearly two-thirds of total use.",
        ],
      },
      {
        body: [
          "Embodied energy--mostly aluminum, copper, steel, and magnets--is roughly 61% higher than airplanes because of hyperloop's materials. Short regional routes look favorable relative to aviation, but long hauls trail both planes and high-speed rail.",
        ],
      },
      {
        body: [
          "The paper's real value is transparency. By publishing methodology, it gives policy teams like ours a baseline to refine when evaluating routes, grades, and leakage mitigation.",
        ],
      },
    ],
  },
  {
    id: "rapid-depressurization",
    slug: "rapid-depressurization",
    title: "Understanding Rapid Depressurization in Hyperloop Systems",
    author: "Texas Guadaloop",
    publishedAt: "2024-09-30T00:00:00.000Z",
    excerpt:
      "Roth's classic research on explosive decompression details the gruesome progression inside the human body--motivation enough for our depressurization team to obsess over mitigation layers.",
    readingTime: "3 min read",
    coverImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    tags: ["Safety", "Research", "Operations"],
    sections: [
      {
        body: [
          "Financial, political, and physical barriers already challenge hyperloop, but rapid depressurization might be the most visceral. The paper \"Rapid (Explosive) Decompression Emergencies In Pressure-Suited Subjects\" by Emanuel M. Roth maps out exactly what happens to lungs in three violent phases.",
        ],
      },
      {
        title: "Isometric to Attenuation Phases",
        body: [
          "Phase one lasts about 10 milliseconds with no volume change. Phase two sees the chest expand, gas escape, and tissues rupture as tensile strength is exceeded, leading to hemorrhage, edema, and other trauma.",
        ],
      },
      {
        title: "Maximal Expansion and Systemic Effects",
        body: [
          "Phase three returns the lungs to an isometric state as gas emboli enter the bloodstream. Roth also describes pneumomediastinum, pneumothorax, aeremboli, and ebullism--harsh reminders of what riders could experience without safeguards.",
        ],
      },
      {
        body: [
          "The biological horror story reinforces why Guadaloop's depressurization team must build redundant seals, emergency protocols, and rapid-response playbooks before any passenger pod hits the tube.",
        ],
      },
    ],
  },
  {
    id: "mass-transit-decisions",
    slug: "mass-transit-decisions",
    title: "Factors in Mass Transit System Decisions",
    author: "Texas Guadaloop",
    publishedAt: "2024-09-28T00:00:00.000Z",
    excerpt:
      "Choosing between at-grade, elevated, or tunnel alignments depends on geography, politics, and longevity--and those insights help frame where hyperloop truly fits.",
    readingTime: "2 min read",
    coverImage:
      "https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=1600&q=80",
    tags: ["Policy", "Transit", "Planning"],
    sections: [
      {
        body: [
          "Working Group 13 of the International Tunnelling Association surveyed 30 cities across 19 countries, unpacking why transit systems split between above- and below-grade. Their rule of thumb pegged cost ratios at roughly 1:3:6 for at-grade, elevated, and underground.",
        ],
      },
      {
        body: [
          "Underground metros are expensive but deliver the biggest time savings, reliability, and ability to weave through dense downtowns without scarring neighborhoods. Cities like Budapest and Taipei save millions of public minutes per day.",
        ],
      },
      {
        body: [
          "Above-ground systems thrive in newer cities with cheaper land but risk creating \"urban blight\" if not designed thoughtfully. Some elevated corridors have even been removed after public backlash.",
        ],
      },
      {
        body: [
          "The authors urge planners to invest for longevity--few cities regret finishing a transit line correctly. Those lessons transfer directly to hyperloop: cost, urban integration, and public values must align before we ever pick a grade.",
        ],
      },
    ],
  },
];
