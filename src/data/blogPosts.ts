import aPexImg from "@/gallery/blogs/A*pex.avif";
import baseStationsImg from "@/gallery/blogs/base_stations.avif";
import depressureImg from "@/gallery/blogs/depressure.avif";
import implementationImg from "@/gallery/blogs/implementation.avif";
import lifeCycleImg from "@/gallery/blogs/life_cycle.avif";
import martianImg from "@/gallery/blogs/martian.avif";
import massTransitImg from "@/gallery/blogs/mass_transit.avif";
import noahImg from "@/gallery/blogs/NOAH.avif";
import pathfindingImg from "@/gallery/blogs/pathfinding.avif";
import pressureLeakagesImg from "@/gallery/blogs/pressure_leakages.avif";
import rocketDesignImg from "@/gallery/blogs/rocket_design.avif";
import trainsImg from "@/gallery/blogs/trains.avif";
import valvesImg from "@/gallery/blogs/valves.avif";
import directionalImg from "@/gallery/blogs/directional.avif";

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
    id: "directional-search-a-star",
    slug: "directional-search-a-star",
    title: "How Directional Search A* Improves Efficiency and Smoothness",
    author: "Texas Guadaloop",
    publishedAt: "Nov 11, 2025",
    excerpt:
      "Directional Search A* tackles classic shortcomings of A*, smoothing harsh turns, biasing progress toward the goal, and shedding redundant nodes so the solver spends cycles where they matter.",
    readingTime: "3 min read",
    coverImage: directionalImg,
    tags: ["Algorithms", "Simulation", "Routing"],
    sections: [
      {
        body: [
          "I decided to pick the paper “A route planning for oil sample transportation based on improved A* algorithm”. This paper explores the improvement of the A* algorithm, specifically because the usual A* algorithm has issues such as sharp turning points in the path, weak directional guidance during the search, and a large number of computed nodes. Hence, the paper describes a modified approach called the Directional Search A* algorithm."
        ],
      },
      {
        body: [
          "This algorithm explores improving the default A* in 4 main ways:"
        ],
      },
      {
        body: [
          "Angle Improvement : taking sharp angles and converting them into obtuse angles resulting in smoother paths. In current A* paths, most algorithms tend to consider and prioritize purely minimizing cost (typically distance + heuristic) but fail to consider the efficiency of improving angles for angular continuity. The Directional Search A* algorithm encourages the search to choose paths that flow smoothly, instead of abruptly changing direction. This point goes hand in hand with point number 3 as well."
        ],
      },
      {
        body: [
          "Improving Distance Functions : Optimizing distance to reduce search space and shorten path planning time. This point resonates with point 3 as well. In current A* algorithms, A* explores many lateral or irrelevant nodes, expanding a large search frontier before converging on the target. The Directional Search A* algorithm refines the distance function to favor nodes whose direction aligns with the target vector. So the algorithm places some bias in the node that is towards the target."
        ],
      },
      {
        body: [
          "Reducing Redundant Nodes : In the current A* algorithm even though you may not go in a certain route, you will still “consider” these nodes and rule them out. This model tries to remove even the consideration of these nodes. The Directional Search A* algorithm incorporates a redundant node suppression mechanism, which operates on two levels: During the search: the enhanced directionality and angle smoothing discourage exploring irrelevant branches (so fewer nodes are even considered). After the search: any intermediate nodes that do not alter the geometric direction of the path are removed from the final route."
        ],
      },
      {
        body: [
          "Step Size Adjustments : In current A*, if the step size is too small, the search space becomes extremely dense and A* expands many more nodes to reach the goal. Path smoothness might increase, but computation time skyrockets. On the contrary, if the step size is too large, the path may skip over important obstacles or feasible transitions. The final path could be less accurate or even invalid (colliding with obstacles or deviating from the optimal route). The Directional Search A* Algorithm tries to accommodate for the best of the two worlds : in open areas, it can increase the step size — fewer nodes are needed to traverse large, obstacle-free regions. Near obstacles or turns, it can reduce the step size — improving precision and avoiding collisions. This dynamic tuning allows the algorithm to balance efficiency and accuracy automatically during the search."
        ],
      },
      {
        body: [
          "As we can see many of the points made from the paper work together on a similar goal to come together to make the A* algorithm better. Even though the context is very different than the hyperloop as we are focusing in Guad, the A* algorithm’s applications and context are closely paralleled and can help us further understand drawbacks of considering the current A* algorithm. But there is no one formula or algorithm that could be perfect, but regardless it’s important for us to consider both the pros and cons to each path algorithm we decide to take."
        ],
      },
    ],
  },
  {
    id: "strategic-base-stations",
    slug: "strategic-base-stations",
    title:
      "The Strategic Importance of Base Stations and Communication Systems within Hyperloops",
    author: "Texas Guadaloop",
    publishedAt: "Nov 4, 2025",
    excerpt:
      "Communication reliability is the thin line between safe hyperloop operations and catastrophic failure, which is why we are obsessed with how base stations knit pods and the control room together.",
    readingTime: "2 min read",
    coverImage: baseStationsImg,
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
    publishedAt: "Nov 2, 2025",
    excerpt:
      "Gaming AI uses the same A* fundamentals we lean on for hyperloop routing, and digging into its optimizations is reshaping how we architect our map data, heuristics, and memory strategy.",
    readingTime: "3 min read",
    coverImage: pathfindingImg,
    tags: ["AI", "Routing", "Research"],
    sections: [
      {
        body: [
          "While we may be using A* to design an optimal Hyperloop route, A* search algorithms can be used for so much more. While brainstorming what day-to-day things I interact with that use A*, I thought about video games. I thought about how non player characters (NPCs) often have to move from one point to another, and was intrigued by how this was done."
        ],
      },
      {
        body: [
          "That is when I came across A*-based Pathfinding in Modern Computer Games by Xiao Cui and Hao Shi. The paper mentions how with the rising popularity of video games, it’s become important to optimize how NPCs path find. This optimization is done by optimizing the implementation of the A* search algorithm in different ways, and the paper goes over 4 popular optimizations."
        ],
      },
      {
        body: [
          "The first popular optimization is optimizing the search space. Every game environment has an underlying data structure for the AI characters to use, and by optimizing the underlying data structure you can optimize the A* algorithm that is done (because the A* algorithm has less work to do). We can implement this optimization when designing our A* algorithm, by thinking about what data structure would be most optimal for us to represent the different roads, rivers, environmentally protected areas, etc."
        ],
      },
      {
        body: [
          "The second popular optimization is Hierarchal Pathfinding A* (HPA*). This involves breaking up a search space into multiple levels, the paper brings up a great real-world example, considering the path between Los Angeles and Toronto. Finding the most optimal path of all roads between the two cities would be way too expensive. Instead, you can abstract the map to the city level. Find the most optimal route of cities, and then within the cities find the most optimal map of roads. You could even apply another layer of abstraction by finding the most optimal route of neighborhoods within cities. We could implement this optimization when designing our A* algorithm, as we are dealing with real-world maps and cities as well."
        ],
      },
      {
        body: [
          "The third popular optimization is Navigation Mesh (NavMesh). NavMesh is used for AI path finding in 3D worlds. “A NavMesh is a set of convex polygons that describe the ‘walkable’ surface of a 3D environment.” Think of it like a floor plan that shows where the AI can actually move, with polygons separating the different obstructions. An AI starts in a polygon that isn’t the same as the polygon that the destination is in, and keeps moving in polygons towards the polygon that the goal is in. Once in the destination polygon, the AI can move in a straight line to the goal. We could use a similar idea when considering our environmentally protected areas (which for us are “not-walkable”, because under no conditions is the route allowed to go through that), but we won’t be separating our map into polygons so NavMesh isn’t applicable for us."
        ],
      },
      {
        body: [
          "The final optimization is memory optimization. A* requires a large amount of memory to operate, so it is vital to optimize the amount of memory required. One very helpful aspect of this that I believe we should implement in our algorithm is something also found in Iterative Deepening A* (IDA*). The idea behind it is to create a threshold equal to the heuristic at the start node. Then, the neighboring nodes are expanded until either a solution is found that scores below the threshold, or no solution is found. If no solution is found, then the threshold is incremented. This is done until you find a solution. We should implement this, as our heuristic takes up more than just the euclidean distance so we need another way to limit which nodes are visited."
        ],
      },
      {
        body: [
          "The paper then goes on to list how A* pathfinding has been used in many popular games, such as Age of Empires, Civilization V, but is more optimal in FPS (first person shooter) games such as Counter-Strike which have less units moving around. Our A* algorithm won’t be taking multiple units into account, so there won’t be any dynamic change in the paths. By taking into account the four popular optimizations the paper talks about, we can heavily improve our A* algorithm’s complexity and memory usage."
        ],
      },
    ],
  },

  {
    id: "detecting-pressure-leakages",
    slug: "detecting-pressure-leakages",
    title: "Detecting Pressure Leakages in Hyperloop Pods Using Acoustic Emission Signals",
    author: "Texas Guadaloop",
    publishedAt: "Oct 29, 2025",
    excerpt:
      "Acoustic emission sensing paired with adaptive SVD filtering could give hyperloop pods a proactive leak-detection layer that reacts long before pressure sensors notice trouble.",
    readingTime: "2 min read",
    coverImage: pressureLeakagesImg,
    tags: ["Safety", "Operations", "Sensors"],
    sections: [
      {
        body: [
          "Leak detection in a hyperloop pod is essential to guarantee the safety of passengers; however, traditional detection methods are slow and unreliable. Pressure sensors can only detect a leak after a pressure drop has already occurred, which means the effects of the leak may already be significantly affecting the pod. Additionally, these sensors are insensitive to smaller changes in pressure and experience variations due to the environment (temperature, vibrations, and movement). The hyperpod will require proactive solutions to the depressurization problem, not a reactive one."
        ],
      },
      {
        body: [
          "I found a potential solution by reading a paper titled “Pressure vessel leakage detection method based on online acoustic emission signals” by Liu et al. In their study, they proposed a leakage detection method using acoustic emission (AE) signals to detect sounds that characterize gases moving in and out of vessels. Using signal processing, a system for online, reliable, and real-time detection of pressure changes using AE signals can be made."
        ],
      },
      {
        body: [
          "AE signals are generated when leaks generate high-frequency waves that reflect and propagate inside the vessel. These waves can be captured by piezoelectric acoustic emission detectors that detect mechanical stress due to the waves and convert it into electric signals. However, using AE signals by themselves is not sufficient; they have strong noise interference and are sensitive to a broad range of frequencies."
        ],
      },
      {
        body: [
          "To combat these disadvantages, Liu et al. implemented a Singular Value Decomposition (SVD) and Adaptive Singular Value Decomposition (ASVD) algorithm to filter and extract meaningful features in the context of pressure changes from the AE sensor data. SVD is a mathematical technique that involves taking signal matrices (found in the data collection step) and decomposing them into several components to separate the important signal characteristics from background noise. ASVD builds on this technique by updating the filtering method to take into account changing parameters. For example, changes in air vibration, turbulence, and environmental noise will be taken into account in the decomposition process to separate possible leakage events from other signals accurately."
        ],
      },
      {
        body: [
          "The SVD and ASVD filtering techniques will be instrumental in the application of the hyperloop. The magnetic system, high speed, and passenger noise create vibrations that need to be excluded in analysis. By installing AE sensors along the pod’s hull and using the robust signal processing algorithms provided by Liu et al. and similar research, real-time information about the integrity of the pod body and possible risks can be provided. The viability of these algorithms in the context of hyperloop technology is still not certain, but I believe it’s a solution worth pursuing."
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
    publishedAt: "Oct 27, 2025",
    excerpt:
      "Hyperloop may eliminate noise and tailpipe emissions, yet the sealed tube risks carving physical and social barriers unless we design crossings and grade separations intentionally.",
    readingTime: "3 min read",
    coverImage: trainsImg,
    tags: ["Sustainability", "Policy", "Community"],
    sections: [
      {
        body: [
          "Hyperloop is considered a new sustainable transportation mode that will connect major cities at speeds up to 700km/h, allowing us to travel from Dallas to Austin in 40 minutes. While Hyperloop offers ultra-fast travel, its actual environmental implications remain uncertain. The paper “Environmental Impact Evaluation as a Key Element in Ensuring Sustainable Development of Rail Transport” by Milewicz et al. identifies three major environmental concerns for high-speed rail systems: noise pollution, greenhouse gas (GHG) emissions, and habitat fragmentation. In today’s blog, I would like to explore how applicable these three issues are to the hyperloop concept."
        ],
      },
      {
        body: [
          "The paper suggests that the growth of the conventional railway system has contributed to global warming through direct emissions from fuel combustion and indirect emissions from power plants that provide electricity. Additionally, Milewicz notes that noise generated by wheel-rail contact, aerodynamic, and braking systems can negatively affect both human health and existing ecosystems near the corridor. In the hyperloop context, these two issues do not seem significant. The hyperloop system aims for zero direct emissions through the linear electric motors and magnetic levitation powered by solar panels. Also, its sealed, low-pressure tube eliminates wheel-rail friction and aerodynamic drag, meaning it operates silently. Nevertheless, the same structure that makes it clean and quiet also introduces a new problem of habitat fragmentation."
        ],
      },
      {
        body: [
          "According to Milewicz, habitat fragmentation occurs when railway infrastructure divides existing ecosystems, preventing wildlife movement and reproduction activities and leading to wildlife fatalities. Although hyperloop poses no risk of direct contact with wildlife due to a sealed vacuum tube, the tube, with an internal diameter of about 12 feet, creates a solid wall that blocks animal movement more completely than conventional railways, where level crossings are possible. Since the tube must be continuous and airtight, there are fewer natural gaps for wildlife to safely pass through, degrading ecological connectivity. Ironically, hyperloop reduces noise and emissions but replaces invisible pollution with a visible, physical barrier."
        ],
      },
      {
        body: [
          "We believe that the issue of fragmentation expands to human lives as well. The transportation infrastructure has always played a significant role in shaping how communities connect. A clear example is Austin’s Interstate-35. Even though it was originally built to improve mobility, the corridor gradually became a racial and economic boundary separating East and West Austin. Over the past 50 years, the west side, including UT campus and downtown, has become predominantly white and wealthier. As a result, the public investment in education and infrastructure tends to focus on west Austin, while the east side remains isolated. If the Hyperloop were implemented at the surface level, it could repeat this same mistake on a larger scale. A 12-foot-tall tube cutting through a city would serve as a modern wall, reinforcing both social and physical separation instead of encouraging connection between neighborhoods."
        ],
      },
      {
        body: [
          "This is when grade separation comes into play to mitigate these effects. In densely populated areas like Austin, a below-grade hyperloop will minimize the noise pollution and the impact of construction on the surface while encouraging a sense of community. Also, we can consider the above-grade implementation of hyperloop supported by columns, allowing the integration of roads and public spaces beneath it. In rural areas or species-dense regions, an at-grade alignment would be the most cost-effective choice, but as Milewicz suggests, we must integrate wildlife crossings, including overpasses, underpasses, and eco-ducts, to foster safe wildlife migration. Therefore, the thoughtful grade design is a key to restoring ecological connectivity and rebuilding social cohesion."
        ],
      },
      {
        body: [
          "Hyperloop might be revolutionary in reducing emissions and noise, but true sustainability extends beyond these performances. To make hyperloop more sustainable for future generations, we must consider its impacts on existing ecosystems and communities. The future of mobility depends not just on capacity and speed, but also on how well we preserve the connection between places."
        ],
      },
    ],
  },

  {
    id: "noah-concept",
    slug: "noah-concept",
    title: "The NOAH Concept Integrated by Hyperloop",
    author: "Texas Guadaloop",
    publishedAt: "Oct 22, 2025",
    excerpt:
      "Matteo Riviera's NOAH concept reframes hyperloop as the backbone of an autonomous energy-and-transport network, not just a faster train.",
    readingTime: "2 min read",
    coverImage: noahImg,
    tags: ["Energy", "Strategy", "Innovation"],
    sections: [
      {
        body: [
          "In a world where transportation of goods, people, resources, and energy gain an ever increasing footprint on our planet. Matteo Riviera’s paper: High-Speed Trains Comparison to Hyperloop: Energy and Sustainability / Hyperloop Safety Analysis and Integrations to Reach the NOAH Concept, explores the exacerbating issue of balancing the need of long distance transportation through more sustainable means."
        ],
      },
      {
        body: [
          "He begins by highlighting that nearly one-third of Europe’s total energy consumption comes from the transportation sector, with over 90% of it still reliant on fossil fuels. This heavy dependence on unsustainable energy sources exacerbates the urgent need for innovation in mobility. He tackles the problem by using a multi-method approach. First, a MATLAB simulation of the traction energy consumption for three systems over a flat 500-km scenario. Then a more qualitative analysis covering performance, operational/maintenance/disposal costs, environmental impacts. He even conducts a Preliminary Hazard Analysis (PHA) to identify and check safety risks. This serves as a crucial issue for a system designed to move pods, or people, at near-supersonic speeds. The findings suggest that safety engineering must evolve alongside technology, embedding reliability and maintainability from the start."
        ],
      },
      {
        body: [
          "Through these studies, he identifies that the Hyperloop is by far the most energy efficient mode of transportation, as its near zero pressure systems allows for almost no air resistance. In addition, when breaking, it allows for almost 50% of the total energy to be recovered. As I was reading, Riviera delved deep into something that caught my attention. But the thesis goes further than comparing technologies. Riviera introduces the NOAH concept, or Network Operator Autonomous Hyperloop. An urban model that blends transportation with renewable-energy infrastructure. Rather than treating Hyperloop as an isolated system, NOAH sees it as a backbone of a smart-energy network. This integration transforms Hyperloop from a high-speed transport system into an energy ecosystem capable of balancing power flows, supporting local grids, and minimizing environmental impact. Riviera argues that producing more renewable energy alone isn’t enough, but demand reduction and energy synergy must go hand in hand."
        ],
      },
      {
        body: [
          "Ultimately, Riviera envisions the hyperloop through the NOAH concept, as a framework for sustainable transportation. Riviera’s work reminds us that the future of travel isn’t just about speed, but about how intelligently that speed connects to the planet’s energy systems."
        ],
      },
    ],
  },

  {
    id: "how-a-pex-optimizes",
    slug: "directional-search-a-star",
    title: "How A*pex Optimizes Hyperloop Route Planning",
    author: "Texas Guadaloop",
    publishedAt: "Oct 20, 2025",
    excerpt:
      "Directional Search A* tackles classic shortcomings of A*, smoothing harsh turns, biasing progress toward the goal, and shedding redundant nodes so the solver spends cycles where they matter.",
    readingTime: "2 min read",
    coverImage: aPexImg,
    tags: ["Algorithms", "Simulation", "Routing"],
    sections: [
      {
        body: [
          "Designing a Hyperloop route isn’t as simple as connecting two dots on a map. Each potential segment has its own trade-offs considering cost of construction, travel time, environmental impact, route curvature, and lots more. Taking all of these criteria into account, a single “shortest path” algorithm like the vanilla A* algorithm might not cut it anymore."
        ],
      },
      {
        body: [
          "This is why I found the paper A*pex: Efficient Approximate Multi-Objective Search on Graphs by Han Zhang, so insightful into a potential approach we use to tackle managing multiple factors when planning our route. This is because it reframes how we can search for a list of good enough solutions when perfect optimality might be computationally unrealistic."
        ],
      },
      {
        body: [
          "So why does Multi-Objective A* help us with Hyperloop Design? Traditional A* finds the best path by minimizing a single cost, such as distance. But in the Hyperloop’s case, we’re balancing multiple objectives where each forms its own cost component, meaning that every edge in our route graph carries a vector of costs, not just a single weight."
        ],
      },
      {
        body: [
          "This paper also discusses existing flavors of the A* algorithm, like NAMOA* or PP-A* that handle two objectives, and how they become infeasible when used to consider three or more factors. The authors introduced A*pex, a variant of A* that brings three main improvements. First, Compact Representation, where instead of storing every path, A*pex represents sets of similar paths with a single “apex-path pair” that is representative of the combinations of these similar ones. This dramatically reduces memory and runtime. Next, when deciding how to determine the tolerance we have when considering a route as similar, this approach adds an approximation factor (ε) so users can define a tolerance, ε, for how much different a path can be on each factor while still being considered acceptable. For Hyperloop planning, this means, for example, I can find routes that are within 2% of optimal travel time but reduce cost by 20%. Finally, for generalization to a Multi-Objective Space, unlike PP-A*, which was limited to bi-objective problems, A*pex scales to any number of objectives and this is crucial to our use case with hyperloops when balancing so many factors."
        ],
      },
      {
        body: [
          "Working with the A*pex algorithm mentioned in this paper with Hyperloop routing opens the potential approach where, instead of generating one “most optimal route,” we can generate candidate routes that respect multiple constraints. This allows route planners to visualize trade-offs and pick the most suitable route on a case-by-case basis."
        ],
      },
    ],
  },

  {
    id: "robust-pressure-systems",
    slug: "robust-pressure-systems",
    title: "Robust Pressure Systems Inspired by Rocket Design",
    author: "Texas Guadaloop",
    publishedAt: "Oct 14, 2025",
    excerpt:
      "Acoustic emission sensing paired with adaptive SVD filtering could give hyperloop pods a proactive leak-detection layer that reacts long before pressure sensors notice trouble.",
    readingTime: "2 min read",
    coverImage: rocketDesignImg,
    tags: ["Safety", "Operations", "Sensors"],
    sections: [
      {
        body: [
          "With only thirty-five milliseconds to counteract explosive decompression, it is vital to implement a system that can control pressure fluctuating at rapid rates. The paper for this week delves into how rocket motors manage large amounts of pressure in short intervals, Research on Variable Pressure Robust Control of Multichamber Motors by Song et. al."
        ],
      },
      {
        body: [
          "For a general overview, solid rocket motors are a popular choice in aerospace because of their high thrust output, low cost, structural simplicity, and ease of maintenance. However, their fixed thrust limits the flexibility of missiles, thus constraining their application range. However, through the application of pintle modulation technology to SRMs, we can preserve these inherent benefits of SRM and give them thrust regulation capabilities similar to liquid rocket motors. This subsequently enhances pressure control within the motor and other performance benefits."
        ],
      },
      {
        body: [
          "The next couple sections of the paper delves into methods to address the constrained impulse and thrust durations of motors, either through the use of multiple motors or varying fuel utilization, weighing the costs and benefits. Song et. al. propose a solution that utilizes a multi-chamber SRM. The authors believe this configuration delivers optimal performance and enhances adaptability to more complex environments."
        ],
      },
      {
        body: [
          "Controllable pressure is a must for thrust modulation, thus this paper investigates neuron-based PID methods for thrust control based on pintle positioning and pressure control. The PID implementation used machine learning for adaptive PID parameter tuning. For the rest of this section, the authors discuss how other studies use approaches that lead to overshooting with pressure tracking."
        ],
      },
      {
        body: [
          "Section II. System model and Section III Simulation of this paper, delves into using mathematical proofs and modeling equations over time to analyze pressure changes over time. On average, the PDF controller shows a settling time of approximately 0.38s, with overshoot and a transitional period, while the robust controller, the solution proposed by the paper, achieves a faster settling time of around 0.17s, with no overshoot."
        ],
      },
      {
        body: [
          "A comprehensive comparison of the data collected shows that when only valve thermal losses are present, both the linear controller and the robust controller are able to achieve stable tracking control. However, for linear controllers, the pressure tracking exhibits issues such as overshoot and settling time, with tracking performance varying according to changes in the desired reference pressure. Meanwhile, the control system exhibits greater stability issues caused by parameter variations compared to the robust controller. In contrast, with the robust controller, the pressure tracking performance is superior to that of the linear controller, enabling flexible pressure adjustment capabilities."
        ],
      },
      {
        body: [
          "Ultimately the paper concludes that the robust controller design is more suitable for pressure control in multi-chamber engine systems compared to traditional linear controllers. Due to simulation results indicating that the robust controller exhibits excellent tracking performance, effectively addressing issues with overshoot and excessive settling time that are present in the linear controller. Additionally, it demonstrates strong capabilities in suppressing the effects of sudden disturbances (such as rapid pressure drops in adjacent chambers), valve losses, and potential parameter variations."
        ],
      },
    ],
  },

  {
    id: "martian-conditions",
    slug: "martian-conditions",
    title: "Insights from Martian Conditions for Hyperloop Pressure Management",
    author: "Texas Guadaloop",
    publishedAt: "Oct 7, 2025",
    excerpt:
      "Acoustic emission sensing paired with adaptive SVD filtering could give hyperloop pods a proactive leak-detection layer that reacts long before pressure sensors notice trouble.",
    readingTime: "3 min read",
    coverImage: martianImg,
    tags: ["Safety", "Research", "Operations"],
    sections: [
      {
        body: [
          "This past week, our depressurization research team focused on the electronics aspect of how to control our pressure in case of any accidents. Whether it was looking at specific sensors that could detect even the most minute changes, or finding if Raspberry Pis worked in low-pressure environments, I thought it would be interesting to research a specific case study where people have controlled their own pressurized environment. I specifically focused on a paper, Hypobaric Chamber for Wind Sensor Testing in Martian Conditions, that researched the Marslab-UPC hypobaric chamber, a pressurized chamber made to replicate conditions on Mars. I was particularly interested in how the lab had handled pressure management, which is similarly what we are looking into right now."
        ],
      },
      {
        body: [
          "The first thing that stood out to me was how simple their vacuum chamber setup was. The lab used a stainless steel chamber and a standard wind tunnel, but what made it impressive was the level of control achieved through thoughtful engineering. Every valve, gauge, and sensor was placed deliberately to ensure the system could maintain stability despite rapid pressure shifts. Additionally, there is the pumping system that the lab uses. At first, they used solely a rotary pump, which wasn’t effective until they added a roots pump. The roots pump was used to reduce the system's pressure to 0.001 mBar, making the pressure in the chamber significantly lower than what the rotary pump could have achieved. The rotary pump took most of the work, whereas the roots pump allowed the system to reach such low pressures. It reminded me of how our system is only going to be successful by layering multiple different technologies."
        ],
      },
      {
        body: [
          "Another aspect I found really interesting was the cycle time of bringing the system back to atmospheric pressure. For the small MARSLab Chamber, it took around 17 minutes to bring the system down to low pressure and fill it up with normal air. Although 17 minutes sounds like a short amount of time, in the scenario of the vacuum chamber breaking, our team would be working with less than one second to bring the system back to normal pressure while keeping the health and safety of all of our passengers. By decreasing the time used to bring the system to normal pressure, we would be compromising the structure and the safety of the Hyperloop (and the people inside). By reading into this case study, I was able to gain insight into how a highly controlled system like the MARSLab was able to control its pressure, but also learn that the reaction time needed for our project needs to be smaller than expected."
        ],
      },
      {
        body: [
          "One of the things the lab did that I thought was interesting was how they used the Reynolds number and adjusted it to recreate aerodynamic conditions. The Reynolds number is a standard ratio that compares inertial forces to viscous forces in a fluid, and this ratio is used in predicting liquid flow patterns in different environments, like a vacuum chamber or Mars, in this case. They showed that by tweaking pressure and velocity, you could test airflow under Martian-like situations right here on Earth. It would be interesting to use that same equation to help us predict how air would behave inside the tube during a rapid depressurization."
        ],
      },
      {
        body: [
          "In terms of preventing depressurization, we have started the process of designing a sensor network to first detect last-minute pressure changes. From there, it would be interesting to explore how multi-stage pumping systems would help prevent/mitigate the effects of depressurization. It would also be interesting to see if we can use the sensors to anticipate a pressure drop, and by that point the pumping system would be able to pump in extra air or adjust the valves to stabilize the system before anything actually happens. By better understanding different cases in which pressure plays a role in a vacuum, we can take their findings to help advance our current depressurization research."
        ],
      },
    ],
  },

  {
    id: "life-cycle-hyperloop",
    slug: "life-cycle-hyperloop",
    title: "A Life Cycle Look at Hyperloop Sustainability",
    author: "Texas Guadaloop",
    publishedAt: "Oct 6, 2025",
    excerpt:
      "Energy and Emissions Analysis of the Hyperloop Transportation System breaks operating energy into propulsion and vacuum loads, revealing where sustainability claims hold up--and where they don't.",
    readingTime: "2 min read",
    coverImage: lifeCycleImg,
    tags: ["Sustainability", "Energy", "Research"],
    sections: [
      {
        body: [
          "Even though the Hyperloop has often been marketed to be a next generation, greener alternative, much of its design and operation remains secret. According to Energy and Emissions Analysis of the Hyperloop Transportation System, even though there has been significant research on predicting the energy consumption and associated greenhouse gas emissions of rail-based systems, the results of calculations have been published with no explanation of the methodology. Further, in most studies, the energy consumption of rail-based systems have only been correlated to maximum operating speed while not considering distances. This paper makes one of the first attempts to evaluate its viability by looking at energy use and emissions through a clear life cycle approach."
        ],
      },
      {
        body: [
          "To calculate these numbers, the paper builds a framework that splits Hyperloop’s energy demand into operating energy and embodied energy. Operating energy has two parts. The first is propulsion energy, which includes acceleration, constant speed, and braking while working against drag forces in the tube. The second is vacuum energy, which covers the pumping needed to keep the tubes at low pressure, the one time removal of air, and the operation of airlocks during boarding and exits. Equations for these processes were applied to test routes such as Mumbai to Pune, Dubai to Abu Dhabi, and Chicago to Pittsburgh, showing how geography and distance affect outcomes."
        ],
      },
      {
        body: [
          "The results showed that vacuum pumping, not propulsion, makes up most of the operating costs and accounts for nearly two thirds of total energy use. Embodied energy was almost evenly divided between the infrastructure of tubes and stations and the rolling stock of pods and magnets. While Hyperloop performed better than airplanes on short regional routes like Mumbai to Pune, it was less efficient than both airplanes and high speed rail on longer routes such as Chicago to Pittsburgh. In fact, it was estimated that the embodied energy of Hyperloop, which comes mainly from aluminum, copper, steel, and rare earth magnets, is about 61 percent higher than that of airplanes. This is because the system relies heavily on energy intensive materials for the pods and powertrain. This suggests that the environmental benefits of Hyperloop depend strongly on design choices, leakage control, and route length."
        ],
      },
      {
        body: [
          "From my perspective, the value of this study is not in giving final answers but in beginning the process of quantifying environmental parameters. By openly laying out the formulas with their justifications, it creates a foundation that can be refined, which will be important as Hyperloop technology continues to develop. With the policy research team at Guadaloop, there is a real opportunity to build on this work by taking them into account when making environmental evaluations more accurate across different regions and grades. Only through that iterative process will we be able to judge whether Hyperloop can truly deliver on its sustainability claims."
        ],
      },
    ],
  },

  {
    id: "rapid-depressurization",
    slug: "rapid-depressurization",
    title: "Understanding Rapid Depressurization in Hyperloop Systems",
    author: "Texas Guadaloop",
    publishedAt: "Sep 30, 2025",
    excerpt:
      "Roth's classic research on explosive decompression details the gruesome progression inside the human body--motivation enough for our depressurization team to obsess over mitigation layers.",
    readingTime: "3 min read",
    coverImage: depressureImg,
    tags: ["Safety", "Research", "Operations"],
    sections: [
      {
        body: [
          "Research on the feasibility of the Hyperloop Transport System (HTS) has been ongoing since its conception. There are countless financial, political, and physical obstacles standing in the way of a reality where the “fifth mode of transportation” can safely and sustainably operate at scale. A central concern, at least for the focus of the depressurization team, revolves around a critical question encompassed by these obstacles: “In the event of rapid depressurization (i.e., if an orifice is found inside an HTS pod, exposing the pressurized station to the vacuum of the tube), how can we safely protect the passengers in the pod?"
        ],
      },
      {
        body: [
          "To even begin answering this question, we must start at square one. Although it seems morbid, we must ask ourselves if it is even necessary to delve deeper into this topic to avoid an unnecessary waste of time and resources. To initiate a motivation for this topic, we must ask: “What happens if we don’t explore it?”. Therefore, let’s explore the effects of rapid depressurization on humans themselves."
        ],
      },
      {
        body: [
          "The paper of interest this week goes back many decades to the late 60s. “Rapid (Explosive) Decompression Emergencies In Pressure-Suited Subjects” by Emanuel M. Roth explores exactly what the title suggests: the effects of a rapid depressurization event on the human body. For the sake of brevity, we are limiting our summary of this paper to section III, which specifically looks at the lungs, with a couple of explanations from section I to help provide context."
        ],
      },
      {
        body: [
          "Section III of Roth’s paper, titled Pathological Physiology of Explosive Decompression to a Vacuum goes into excruciating biological detail about the sequence of mechanical and physiological stresses inflicted on the lungs. The play-by-play process can be divided into three phases. In phase 1, defined by Roth as the isometric phase, there is no volume change in the lungs. This will last a little longer than 10 ms in humans as the effects of depressurization begin. During the second phase, or the attenuation phase, the chest expands and gas escapes. Disruptions of the tissues can occur as their tensile strength is exceeded. This could lead to pulmonary hemorrhage and edema, which describes the excess of fluid in the lungs due to bleeding. It could also lead to pneumomediastinum or pneumothorax, or the abnormal presence of air or gas in the peritoneal cavity (the space within the abdomen that contains most of the abdominal organs). During the third phase of maximal lung expansion, the lungs return to an isometric state as lung volume decreases. This is when the penetration of bubbles into the bloodstream takes place as gas emboli enter the bloodstream and pass to the arterial circulation."
        ],
      },
      {
        body: [
          "The next four subheadings go in-depth into the effects of the process described in the previous paragraph on the rest of the body. The first describes the contusion and disruption of the lung parenchyma. When the pressure gradient exceeds the tensile strength of alveolar tissue, the lung parenchyma can tear, leading to hemorrhage and edema that would damage gas exchange, as seen in phase 2 from before. In the section Pneumomediastinum and Pneumothorax, as described before, Roth describes air being forced out of ruptured lung tissue into the pleural cavity, causing chest pain. The third section explains aeromboli, which is when gas bubbles enter torn pulmonary veins and reach the arteries. This could obstruct blood flow and trigger ischemic (of lacking blood flow) injury to the brain or heart. This transitions into the final section: Ebullism. At very low pressures, especially at elevations above a limit known as Armstrong’s line, body fluids may boil at normal body temperature, causing skin swelling and mucosal blistering."
        ],
      },
      {
        body: [
          "Obviously, the consequences of a rapid decompression event are not to be taken lightly. The sheer horror and, for lack of a better word, gore that results from such a quick and violent event establishes a clear motivation for our work as a research team: to mitigate the effects of such an unforgiving monstrosity. Finding solutions to this problem would open up a huge discussion on the safety of the HTS for passengers. Ultimately, addressing these challenges is essential if the hyperloop is ever to move from a theoretical concept to a safe, practical reality."
        ],
      },
    ],
  },

  {
    id: "mass-transit-decisions",
    slug: "mass-transit-decisions",
    title: "Factors in Mass Transit System Decisions",
    author: "Texas Guadaloop",
    publishedAt: "Sep 28, 2025",
    excerpt:
      "Choosing between at-grade, elevated, or tunnel alignments depends on geography, politics, and longevity--and those insights help frame where hyperloop truly fits.",
    readingTime: "2 min read",
    coverImage: massTransitImg,
    tags: ["Policy", "Transit", "Planning"],
    sections: [
      {
        body: [
          "The implementation of mass transit systems in urban environments is a complicated task, involving local politics, public approval, and geographic location. According to a paper by Working Group 13 of the International Tunnelling Association, the choice of constructing mass transit systems above ground or below ground rests largely on the urban environment and public values of the city. Through surveying 30 cities in 19 countries across 4 continents, the authors sought to understand the key reasons behind why mass transit systems are constructed so differently around the world."
        ],
      },
      {
        body: [
          "A clear conclusion was made about the cost effectiveness and time savings of some forms of mass transit systems. In a broad scope, the differences in cost among at-grade, above-grade, and below-grade transit systems were simplified into a 1/3/6 ratio, with below-grade being the most taxing. While the cost of digging tunnels and installing the infrastructure for such systems has steadily declined with improvements in technology, the price of modern amenities and safety regulations has kept the overall cost steady."
        ],
      },
      {
        body: [
          "The high cost of underground Metro systems is rewarded with the highest time savings and reliability of any other possible mode, saving up to one hour per day for commuters in cities like Budapest and saving 1.5 million public minutes per day in Taipei. The construction of mass transit systems even offers the indirect benefit of reducing traffic congestion for car drivers, as seen in Tokyo where the construction of mass transit systems reduced the number of cars in the region by 15 million. Underground transit systems were also preferred in dense urban centers for their ability to “penetrate the existing urban fabric,” preserve the environment, and avoid above ground barriers."
        ],
      },
      {
        body: [
          "Above ground transit systems present reversed costs and benefits to underground systems. Above ground systems are typically constructed in newer cities with lower land cost, and when mixed with more affordable above ground construction practices are seen as the more affordable option. In most cases where the choice of constructing either above ground or underground systems were available, above ground systems were chosen due to cost effectiveness. Above ground systems come with the issue of being unsightly “urban blight,” and historically some systems have been removed after facing public opposition."
        ],
      },
      {
        body: [
          "The authors recognize that choosing the right form of transit system for a city is an extraordinarily complicated task, and therefore they urge planners and policy makers to consider the longevity of such systems. The authors state that few cities have come to regret their choice in implementing mass transit systems, so making the proper investment to help such a system stand the test of time is imperative."
        ],
      },
    ],
  },

  {
    id: "eu-trade-hyperloop",
    slug: "eu-trade-hyperloop",
    title: "Exploring Potential Hyperloop Implementations Throughout The EU",
    author: "Texas Guadaloop",
    publishedAt: "Sep 24, 2025",
    excerpt:
      "The socioeconomic impacts of a hyperloop on EU trade networks highlight both promise and complexity across key corridors.",
    readingTime: "2 min read",
    coverImage: implementationImg,
    tags: ["Sustainability", "Energy", "Research"],
    sections: [
      {
        body: [
          "The Hyperloop is a novel, high-speed transportation system that has the potential to improve existing modes of trade, travel, and delivery. In a paper by Vesjolijs, Stukalina, and Zervina, the socioeconomic impacts of the Hyperloop on trade routes throughout the European Union (EU) are examined. By running multiple scenarios that examine the current trade routes traversing the continent, along with potential ones that might be more feasible given advanced technology, the authors aim to understand the effects of a theoretical hyperloop system on EU trade."
        ],
      },
      {
        body: [
          "Their research incorporates a systematic approach that considers existing literature, computational methods, and an analysis of their overall findings. They draw from industry reports, cost projections, and potential parallels for the Hyperloop. Using this data, they implemented the quantitative Poisson Pseudo Maximum Likelihood (PPML) method with Hyperloop variables to research how existing trade flows would be influenced. Within this model, they considered bilateral distance, as well as potential Hyperloop-specific parameters. In their final analysis, they identified the benefits of Hyperloop implementation, potential risks, and provided overall recommendations for its real-world implementation. Utilizing their PPML Model, they were able to acknowledge potential trade routes, organizing them by the countries of origin and destination and the year in which they traveled."
        ],
      },
      {
        body: [
          "They acknowledge that while the high-speed abilities of a hyperloop system improve connectivity, they should be quantified in a way that represents this improvement in freight and resource transportation. The authors acknowledge GDP disparities between companies, as well as the potential of Hyperloop implementation affecting a country’s GDP over time. As a part of their analysis, they compare specific routes by looking at effects on speed, time, carbon emissions, and energy use. Further, comparisons were applied across different Hyperloop models to account for technological differences."
        ],
      },
      {
        body: [
          "Through their gravity model framework and impact simulations, the authors of this paper identified improvements in import and export volumes in various trade corridors. Among both positive and negative results, they found a 15% increase in exports and a 10% increase in imports for overall European trade. With the quantitative application and analysis provided, the Hyperloop is delineated as a promising method of trade."
        ],
      },
    ],
  },

  {
    id: "exploring-valves",
    slug: "exploring-valves",
    title: "Exploring Valves for Depressurization",
    author: "Texas Guadaloop",
    publishedAt: "Sep 21, 2025",
    excerpt:
      "Mechanical valves, water PEEP systems, and oxygen-mixing airflow control all offer surprising lessons for emergency hyperloop pressure management.",
    readingTime: "2 min read",
    coverImage: valvesImg,
    tags: ["Safety", "Operations", "Research"],
    sections: [
      {
        body: [
          "This past week, I’ve been researching different effects a loss of pressure has on the human body and subsequently, ways we can systematically control a pressure differential. With this, the paper I’ll be talking about today is A Systematic Technical Review of the Systems for the Continuous Positive Airway Pressure."
        ],
      },
      {
        body: [
          "It essentially dives into the usage of CPAP, or continuous positive airway pressure, systems. It’s that device that allows you to keep your airways open when sleeping, mainly preventative for people who experience sleep apnea or preterm infants."
        ],
      },
      {
        body: [
          "Now, what I was mainly interested in was the different methods it uses to control pressure. The intuitive way I would say is using something called the venturi effect. It states that the volume or flow rate must stay constant within a pipe. Thus, with some more complex applications, we can manipulate the flow rate with varying levels of oxygen mixed in with the air. This allows us to control how much air goes into the patient’s lungs during a single breathing cycle."
        ],
      },
      {
        body: [
          "Another popular method the paper explored was using water PEEP valves. Essentially, you blast that gas into a water cylinder, and the depth of the water determines the pressure. So, we can control the pressure by manipulating the water level in the cylinder, corresponding to a more or less flow rate of the gas."
        ],
      },
      {
        body: [
          "The final novel method it peered into was the usage of mechanical valves. In most cases, it is not mechanical. Instead, there would be a sensor that is constantly scanning pressure levels. Depending on the preferred pressure and sensed pressure, it would send a signal to the other system, which releases gas, changes concentrations, etc… In the mechanical case, the valve is spring-loaded and held by pressure. Thus, the very act of reducing pressure would result in the valve releasing to bring the system back to equilibrium. In such a case, there would be no reliance on the circuity or accuracy of sensors. Rather, a property of the mechanical valve itself would allow it to control air flow."
        ],
      },
      {
        body: [
          "Now, these methods, of course, provide value in the medical space, but they also give insight into emergency response systems within the hyperloop. When designing a system that can mitigate the effects of a massive pressure differential, two big problems are figuring out a way to repressurize the chamber and then also doing it predictably. While medical systems only handle this on a smaller scale, the usage of purely mechanical valves and continuous positive airway systems seems promising."
        ],
      },
    ],
  },
];
