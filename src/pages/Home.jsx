// import React from "react";
// import { SplineSceneBasic } from "../../components/ui/demo.jsx";
// import { SpotlightIB } from "../../components/ui/spotlight-ibelick.jsx";

// export default function Home({ handleCopy }) {
//   return (
//     <div className="min-h-screen bg-neutral-900 text-neutral-100 font-sans p-6 md:p-12 selection:bg-neutral-800 selection:text-white relative overflow-hidden">
//       {/* Subtle Ibelick interactive background glow (Custom Hover Spotlight) */}
//       <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
//         <SpotlightIB size={400} />
//       </div>

//       {/* Main Container */}
//       <main className="max-w-6xl mx-auto grid grid-cols-1 gap-12 relative z-10 pt-4">
//         {/* Live Demo Widget with 3D Spline and integrated Vector Background Paths */}
//         <section id="demo" className="scroll-mt-6">
//           <SplineSceneBasic />
//         </section>
//       </main>
//     </div>
//   );
// }

import Hero from "../components/HomePage/Hero"
import CoreCapabilitiesGrid from "../components/HomePage/CoreCapabilitiesGrid"
import About from "../components/HomePage/about"

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-neutral-800 selection:text-white relative overflow-hidden">
      <Hero />
      <CoreCapabilitiesGrid />
      <About />
    </div>
  );
}