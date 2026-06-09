// import React from "react";

// const About = () => {
//   const features = [
//     "Proven Results",
//     "Customized Strategies",
//     "Expertise and Experience",
//     "Dedicated Support",
//     "Transparent Reporting",
//     "Continuous Improvement"
//   ];

//   return (
//     <section className="py-24 relative overflow-hidden bg-white text-[#1b3168] font-sans">
//       {/* Background subtle gradients */}
//       <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-blue-50 to-transparent rounded-full blur-3xl pointer-events-none"></div>
//       <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-rose-50 to-transparent rounded-full blur-3xl pointer-events-none"></div>

//       <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col lg:flex-row items-center gap-16">
        
//         {/* Left Side: Content */}
//         <div className="flex-1 space-y-8">
//           <div className="inline-block">
//             <span className="text-xs font-bold tracking-[0.2em] text-[#f15c67] uppercase bg-rose-50 border border-rose-100 px-5 py-2.5 rounded-full shadow-sm">
//               About Us
//             </span>
//           </div>
          
//           <h2 className="text-5xl lg:text-6xl font-serif font-medium leading-[1.15] tracking-tight text-[#11224f]">
//             Crafting seamless experience <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1b3168] to-[#f15c67]">elevate your digital products</span>
//           </h2>
          
//           <p className="text-lg text-[#4e5c80] leading-relaxed max-w-2xl">
//             Learn how our talented designers combine creativity and functionality to deliver captivating user experiences for your audience.
//           </p>

//           {/* Feature Grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
//             {features.map((feature, index) => (
//               <div 
//                 key={index} 
//                 className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 bg-white hover:bg-slate-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(27,49,104,0.08)] group"
//               >
//                 <div className="w-2.5 h-2.5 rounded-full bg-slate-300 group-hover:bg-[#f15c67] transition-colors duration-300"></div>
//                 <span className="text-[#1b3168] font-medium tracking-wide text-sm">{feature}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Right Side: Visual/Abstract Element */}
//         <div className="flex-1 w-full flex justify-center relative lg:justify-end mt-12 lg:mt-0">
//           <div className="w-full max-w-[500px] aspect-square rounded-[2.5rem] border border-[#e5eefc] bg-gradient-to-br from-[#f8fafc] to-white overflow-hidden relative shadow-[0_20px_50px_rgba(27,49,104,0.1)] flex items-center justify-center group">
//             {/* Grid Pattern Background */}
//             <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b31680a_1px,transparent_1px),linear-gradient(to_bottom,#1b31680a_1px,transparent_1px)] bg-[size:32px_32px]"></div>
            
//             {/* Center Glow */}
//             <div className="absolute w-72 h-72 bg-blue-100/50 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:bg-rose-100/50 transition-all duration-700"></div>
            
//             {/* Abstract UI Elements */}
//             <div className="relative z-10 w-48 h-48 border-[1px] border-slate-200 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
//                 <div className="absolute inset-2 border-[1px] border-dashed border-slate-300 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
//                 <div className="w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center border border-slate-100">
//                    <div className="w-12 h-12 bg-[#1b3168] rounded-full shadow-inner"></div>
//                 </div>
                
//                 {/* Orbiting Dots */}
//                 <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#f15c67] rounded-full shadow-[0_0_10px_rgba(241,92,103,0.5)]"></div>
//                 <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#1b3168] rounded-full"></div>
//             </div>
//           </div>
//         </div>
        
//       </div>
//     </section>
//   );
// };

// export default About;



import React, { useRef, useState } from 'react';
import {motion} from 'framer-motion'
import { HandCoins, Wrench, Users, Play } from 'lucide-react';
import teamPhotoImg from "../../../assets/teamPhoto.png"
import videoThumbnail from "../../../assets/videoThumbnail.png"
import video from "../../../assets/video.mp4"

const DEFAULT_IMAGES = {
  teamPhoto: teamPhotoImg,
  videoThumbnail: videoThumbnail,
};
const content = {
  pillText: 'ABOUT US',
  titleOrange: 'Introduction To',
  titleDark: 'Best Digital Agency!',
  descColumn1: 'Harum quisquam amet debitis pariatur quas? Nemo excepturi duis minim nostrud officiis dolorem fugit itaque, fugiat excepturi modi, porta.',
  descColumn2: 'Odio velit, odit, est, euismod aliquid luctus pharetra vero, condimentum, nostrum mi venenatis, mollit odio mi, unde semper adipiscing aut..',
  features: [
    {
      id: 'price-guaranteed',
      title: 'Best Price Guaranteed',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      iconType: 'price',
      bgIconColor: '#ff5421', // exact brand color
    },
    {
      id: 'finance-analysis',
      title: 'Finance Analysis',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      iconType: 'finance',
      bgIconColor: '#18181b', // exact dark slate/black color
    },
    {
      id: 'professional-team',
      title: 'Professional Team',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      iconType: 'team',
      bgIconColor: '#ff5421', // exact brand color
    },
  ],
};

export default function AboutSection() {
  const sectionRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Floating helper key elements
  const renderIcon = (iconType) => {
    switch (iconType) {
      case 'price':
        return <HandCoins className="w-6 h-6 stroke-[2]" />;
      case 'finance':
        return <Wrench className="w-6 h-6 stroke-[2]" />;
      case 'team':
        return <Users className="w-6 h-6 stroke-[2]" />;
      default:
        return null;
    }
  };
const onOpenVideo = () => {
  setIsPlaying(true);
};
  const headingMotionProps = {
    initial: { x: -145, opacity: 0 },
    whileInView: { x: 0, opacity: 1 },
    viewport: { once: false, amount: 0.15 },
    transition: { type: "spring", stiffness: 45, damping: 18 }
  };

  const leftParaMotionProps = {
    initial: { x: -80, opacity: 0 },
    whileInView: { x: 0, opacity: 1 },
    viewport: { once: false, amount: 0.15 },
    transition: { type: "spring", stiffness: 35, damping: 16, delay: 0.25 }
  };

  const rightParaMotionProps = {
    initial: { x: 140, opacity: 0 },
    whileInView: { x: 0, opacity: 1 },
    viewport: { once: false, amount: 0.15 },
    transition: { type: "spring", stiffness: 45, damping: 18, delay: 0.12 }
  };

  return (
    <section 
      id="about-us-section" 
      ref={sectionRef} 
      className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24 max-w-7xl mx-auto"
    >
      {/* Top layout: Heading and Descriptions Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14 md:mb-16">
        
        {/* Left Box (Heading) */}
        <motion.div {...headingMotionProps} className="lg:col-span-6 flex flex-col items-start">
          {/* Badge & Storytelling */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.02)] border border-slate-100 text-[11px] font-bold tracking-wider uppercase text-[#ff5421]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff5421] animate-ping" />
              ABOUT US
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff5421]" />
            </div>
          </div>

          {/* Main Title */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-5.5xl font-extrabold tracking-tight text-[#1c223a] leading-[1.12]">
            <span className="text-[#ff5421]">{content.titleOrange}</span>{' '}
            <span className="block mt-1 sm:inline sm:mt-0">{content.titleDark}</span>
          </h1>
        </motion.div>

        {/* Right Box (Description columns with opposite scroll motion) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:pt-10">
          <motion.p {...leftParaMotionProps} className="text-slate-500 text-sm md:text-[14.5px] leading-relaxed font-sans font-medium text-justify">
            {content.descColumn1}
          </motion.p>
          <motion.p {...rightParaMotionProps} className="text-slate-500 text-sm md:text-[14.5px] leading-relaxed font-sans font-medium text-justify">
            {content.descColumn2}
          </motion.p>
        </div>

      </div>

      {/* Core Feature highlight cards - exactly reconstructed */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7 mb-14 md:mb-20">
        {content.features.map((feature) => (
          <div
            key={feature.id}
            className="bg-white rounded-[26px] p-6 shadow-[0_12px_45px_rgba(0,0,0,0.035)] border border-slate-100 hover:shadow-[0_24px_55px_rgba(0,0,0,0.075)] transform hover:-translate-y-1.5 transition-all duration-300 flex items-center gap-4.5"
          >
            {/* Custom Styled Round Icons matching colors perfectly */}
            <div
              className="w-13.5 h-13.5 rounded-full flex items-center justify-center shrink-0 text-white shadow-md shadow-slate-100 transition-transform duration-500 hover:rotate-12"
              style={{ backgroundColor: feature.bgIconColor }}
            >
              {renderIcon(feature.iconType)}
            </div>
            
            {/* Card Wording */}
            <div className="flex-grow min-w-0">
              <h3 className="font-sans font-extrabold text-[#1c223a] text-base md:text-[16.5px] leading-snug mb-1">
                {feature.title}
              </h3>
              <p className="font-sans text-xs text-slate-400 font-medium leading-relaxed truncate">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Overlapping Workspace Image Layout - premium responsive simulation */}
      <div className="relative w-full max-w-5.5xl mx-auto pb-8 sm:pb-12 md:pb-16 mt-4">
        
        {/* Main Picture Context (Left, 75% width) */}
        <div className="w-full md:w-[78%] aspect-video md:aspect-[16/10.2] overflow-hidden rounded-[32px] shadow-2xl relative border border-slate-100/50">
          <img
            src={DEFAULT_IMAGES.teamPhoto}
            alt="Digital Agency Creative Collaboration"
            className="w-full h-full object-cover transform hover:scale-[1.03] transition-transform duration-[1200ms] ease-out"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          
          {/* Corner badge on main photo */}
          <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-2xl shadow-md border border-white/40 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold text-slate-800">MILAN HQ • ACTIVE SESSION</span>
          </div>
        </div>

        {/* Overlapping Video Clip (Right, thick white outline, play controls) */}
        <div className="absolute -bottom-4 -right-2 sm:-bottom-8 sm:-right-4 md:-bottom-12 md:right-0 w-[55%] sm:w-[48%] md:w-[44%] aspect-video md:aspect-[4/3] rounded-[28px] bg-white p-3 md:p-3.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.18)] z-10 hover:shadow-[0_30px_70px_-10px_rgba(0,0,0,0.22)] transition-all duration-300 transform hover:scale-[1.02]">
          {/* <div
            onClick={onOpenVideo}
            className="relative w-full h-full overflow-hidden rounded-[20px] group cursor-pointer"
          >
            <img
              src={DEFAULT_IMAGES.videoThumbnail}
              alt="Dynamic Interactive Presentation"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            
            
            <div className="absolute inset-0 bg-slate-950/15 group-hover:bg-slate-950/25 transition-all duration-300 flex items-center justify-center">
              
              <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-[#ff5421] text-white flex items-center justify-center shadow-lg shadow-[#ff5421]/30 hover:scale-110 active:scale-95 transition-all duration-300 relative">
                <span className="absolute inset-0 rounded-full bg-[#ff5421] animate-ping opacity-25" />
                <Play className="fill-current w-5 h-5 sm:w-6.5 sm:h-6.5 ml-1" />
              </div>
            </div>

            <div className="absolute bottom-3 inset-x-3 bg-slate-950/60 backdrop-blur-md rounded-xl p-2 border border-white/10 hidden sm:flex items-center justify-between">
              <div>
                <p className="text-[9px] text-brand uppercase font-extrabold tracking-wider">Showcase video</p>
                <p className="text-[10px] text-white font-medium truncate max-w-[120px]">Meet our creative directors</p>
              </div>
              <span className="text-[9px] font-mono text-slate-300 bg-white/10 px-1.5 py-0.5 rounded">0:30</span>
            </div>

          </div> */}
          <div className="relative w-full h-full overflow-hidden rounded-[20px]">
  {!isPlaying ? (
    <>
      <img
        src={DEFAULT_IMAGES.videoThumbnail}
        alt="Dynamic Interactive Presentation"
        className="w-full h-full object-cover"
      />

      <div
        onClick={onOpenVideo}
        className="absolute inset-0 bg-slate-950/20 flex items-center justify-center cursor-pointer"
      >
      <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-[#ff5421] text-white flex items-center justify-center shadow-lg shadow-[#ff5421]/30 hover:scale-110 active:scale-95 transition-all duration-300 relative">
        <span className="absolute inset-0 rounded-full bg-[#ff5421] animate-ping opacity-25" />
        <Play className="fill-current w-5 h-5 sm:w-6.5 sm:h-6.5 ml-1" />
      </div>
      </div>
    </>
  ) : (
    <video
      src={video}
      controls
      autoPlay
      className="w-full h-full object-cover"
    />
  )}
</div>
        </div>

      </div>
    </section>
  );
}
