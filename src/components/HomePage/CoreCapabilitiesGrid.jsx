import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  TrendingUp, 
  Zap, 
  Globe, 
  Target, 
  Sliders, 
  Calculator, 
  Clock,
  ChevronRight,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';



const services = [
  {
    id: "seo",
    title: "SEO Consultancy",
    description: "Dolor enim dolor labore velit nulla sit exercitation proident esse culpa commodo n irure esse velit commodo.",
    category: "SEARCH MARKETING",
    accentColor: "#f15c67",
    metricLabel: "Search Visibility",
    metricValue: "+182%",
    features: [
      "Semantic Relevance & Keyword Mapping",
      "Core Web Vitals Technical Schema Audit",
      "High-Value Backlink Analysis & Strategy",
      "Dynamic Rich Snippet Structuring"
    ],
    timeline: "3-4 Weeks Implementation",
    estimatedRoI: "15.4x Average Return"
  },
  {
    id: "optimization",
    title: "Site Optimization",
    description: "Voluptate in sunt commodo aute do. Dolor enim dolor labore velit nulla sit exetion irure esse proid.",
    category: "PERFORMANCE & ACCELERATION",
    accentColor: "#f15c67",
    metricLabel: "Load Time Speedup",
    metricValue: "4.8x Faster",
    features: [
      "Static Asset Edge CDN Distributions",
      "Next-Gen Format Code Splitting & Treeshaking",
      "Hydration Phase Optimization & Chunking",
      "Render Blocking Resource Removal"
    ],
    timeline: "2 Weeks Optimization Phase",
    estimatedRoI: "68% Drop in Bounce Rates"
  },
  {
    id: "rankings",
    title: "Page Rankings",
    description: "Dolor enim dolor labore velit nulla sit exercitation proident esse culpa commodo n irure esse velit commodo.",
    category: "SERP GROWTH",
    accentColor: "#f15c67",
    metricLabel: "Top 3 Keyword Placements",
    metricValue: "#1 Position",
    features: [
      "Competitive SERP Landscape Breakdown",
      "Local Citation & Regional Mapping",
      "Continuous Rankings Telemetry Logging",
      "Algorithmic Trend Mitigation Strategy"
    ],
    timeline: "4-6 Weeks Maturation",
    estimatedRoI: "+220% Organic Leads Growth"
  },
  {
    id: "retention",
    title: "User Retention",
    description: "Voluptate in sunt commodo aute do. Dolor enim dolor labore velit nulla sit exetion irure esse proid.",
    category: "CONVERSION OPTIMIZATION",
    accentColor: "#f15c67",
    metricLabel: "Customer Repeat Purchases",
    metricValue: "+84% Rate",
    features: [
      "User Cohort Action Mapping & Behavior Analytics",
      "Personalized Intent-Triggered Email Triggers",
      "Friction-Free Checkout & Funnel Reductions",
      "Interactive Game-design & Rewards Mechanics"
    ],
    timeline: "3 Weeks Build & Setup",
    estimatedRoI: "2.5x Lifetime Value Boost"
  }
];
// ==========================================
// INTERACTIVE HIGH-FIDELITY CUSTOM SVG ICONS
// ==========================================

const SeoConsultancyIcon = ({ isHovered }) => {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="transition-transform duration-500 ease-out"
      style={{ transform: isHovered ? 'scale(1.08)' : 'scale(1)' }}
    >
      {/* Laptop Screen Body */}
      <rect
        x="22"
        y="30"
        width="56"
        height="38"
        rx="4"
        className="stroke-[#1b3168] fill-white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Laptop Keyboard / Base */}
      <path
        d="M16 68H84C85.5 68 86 69 84.5 70.5L78 77H22L15.5 70.5C14 69 14.5 68 16 68Z"
        className="stroke-[#1b3168] fill-[#f4f7fe]"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Keyboard trackpad line */}
      <line
        x1="44"
        y1="73"
        x2="56"
        y2="73"
        className="stroke-[#1b3168]"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Lightbulb Glow Radiance (Coral Color) */}
      <g className={`transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-80'}`}>
        <path
          d="M36 18L39 21"
          className="stroke-[#f15c67] origin-center"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            animation: isHovered ? 'pulseGlow 1.2s infinite ease-in-out' : 'undefined'
          }}
        />
        <path
          d="M50 13V16"
          className="stroke-[#f15c67]"
          strokeWidth="2.1"
          strokeLinecap="round"
          style={{
            animation: isHovered ? 'pulseGlow 1.2s infinite ease-in-out 0.2s' : 'undefined'
          }}
        />
        <path
          d="M64 18L61 21"
          className="stroke-[#f15c67]"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            animation: isHovered ? 'pulseGlow 1.2s infinite ease-in-out 0.4s' : 'undefined'
          }}
        />
      </g>

      {/* Lightbulb Glass Dome */}
      <path
        d="M38 38C38 31.3726 43.3726 26 50 26C56.6274 26 62 31.3726 62 38C62 41.5 60.5 44 59 46L57 51H43L41 46C39.5 44 38 41.5 38 38Z"
        className="stroke-[#1b3168] fill-white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Lightbulb Screw Base & Filament */}
      <path
        d="M45 51H55"
        className="stroke-[#1b3168]"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M47 54H53"
        className="stroke-[#1b3168]"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M49 57H51"
        className="stroke-[#1b3168]"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Checkmark inside lightbulb in coral red */}
      <path
        d="M45 37.5L48.5 41L55.5 34"
        className="stroke-[#f15c67]"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 20,
          strokeDashoffset: isHovered ? 0 : 0,
          animation: isHovered ? 'drawCheck 1s ease-out' : 'undefined'
        }}
      />

      {/* CSS For Keyframe animations */}
      <style>{`
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.3; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        @keyframes drawCheck {
          from { stroke-dashoffset: 20; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </svg>
  );
};

const SiteOptimizationIcon = ({ isHovered }) => {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="transition-transform duration-500 ease-out"
      style={{ transform: isHovered ? 'scale(1.08) translateY(-3px)' : 'scale(1)' }}
    >
      {/* Laptop screen background */}
      <rect
        x="22"
        y="38"
        width="56"
        height="32"
        rx="3"
        className="stroke-[#1b3168] fill-white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Keyboard Bed */}
      <path
        d="M16 70H84C85.5 70 86 71 84.5 72.5L80.5 77H19.5L15.5 72.5C14 71 14.5 70 16 70Z"
        className="stroke-[#1b3168] fill-[#f4f7fe]"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Rocket Launching diagonal */}
      <g 
        className="transition-transform duration-500"
        style={{
          transform: isHovered ? 'translate(4px, -4px)' : 'none'
        }}
      >
        {/* Flame (Coral red) */}
        <path
          d="M37 62C34.5 63 32 60 33 57.5L35 53.5L41.5 60L37 62Z"
          className="fill-[#f15c67] stroke-[#f15c67]"
          strokeWidth="1.5"
          strokeLinejoin="round"
          style={{
            animation: 'flicker 0.15s infinite alternate'
          }}
        />

        {/* Rocket booster cone (deep navy) */}
        <path
          d="M37 54L44.5 41"
          className="stroke-[#1b3168]"
          strokeWidth="2"
        />

        {/* Rocket Wing Right */}
        <path
          d="M50.5 39.5L54 48L46.5 47L50.5 39.5Z"
          className="stroke-[#1b3168] fill-[#f4f7fe]"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Rocket Wing Left */}
        <path
          d="M37.5 52.5L46 56L45 48.5L37.5 52.5Z"
          className="stroke-[#1b3168] fill-[#f4f7fe]"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Rocket Main Body */}
        <path
          d="M38 52L54 36C57 33 61 31 63 31C63 33 61 37 58 40L42 56L38 52Z"
          className="stroke-[#1b3168] fill-white"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Target circle on the Rocket Body (Coral red accent decoration) */}
        <circle
          cx="49"
          cy="45"
          r="2.5"
          className="fill-[#f15c67] stroke-[#f15c67]"
          strokeWidth="1"
        />
      </g>

      {/* Speed sparks floating (Coral dot animations) */}
      <circle
        cx="72"
        cy="24"
        r="1.5"
        className="fill-[#f15c67] stroke-[#f15c67]"
        style={{
          animation: isHovered ? 'pulseGlow 1s infinite alternate 0.2s' : 'undefined'
        }}
      />
      <circle
        cx="25"
        cy="22"
        r="2"
        className="fill-[#f15c67]"
        style={{
          animation: isHovered ? 'pulseGlow 1s infinite alternate 0.5s' : 'undefined'
        }}
      />

      <style>{`
        @keyframes flicker {
          0% { transform: scale(0.9) rotate(-2deg); opacity: 0.8; }
          100% { transform: scale(1.1) rotate(2deg); opacity: 1; }
        }
      `}</style>
    </svg>
  );
};

const PageRankingsIcon = ({ isHovered }) => {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="transition-transform duration-500 ease-out"
      style={{ transform: isHovered ? 'scale(1.08)' : 'scale(1)' }}
    >
      {/* Laptop screen background */}
      <rect
        x="22"
        y="30"
        width="56"
        height="38"
        rx="4"
        className="stroke-[#1b3168] fill-white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Keyboard Bed */}
      <path
        d="M16 68H84C85.5 68 86 69 84.5 70.5L78 77H22L15.5 70.5C14 69 14.5 68 16 68Z"
        className="stroke-[#1b3168] fill-[#f4f7fe]"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bar Chart inside screen */}
      {/* Bar 1 (Left, small, navy) */}
      <rect
        x="33"
        y="48"
        width="6"
        height="12"
        rx="1"
        className="stroke-[#1b3168] fill-white"
        strokeWidth="2.2"
        style={{
          transition: 'height 0.4s ease',
          height: isHovered ? '16px' : '12px',
          y: isHovered ? '44px' : '48px'
        }}
      />

      {/* Bar 2 (Middle, medium, navy) */}
      <rect
        x="43"
        y="42"
        width="6"
        height="18"
        rx="1"
        className="stroke-[#1b3168] fill-[#1b3168]/10"
        strokeWidth="2.2"
        style={{
          transition: 'height 0.4s ease 0.1s',
          height: isHovered ? '22px' : '18px',
          y: isHovered ? '38px' : '42px'
        }}
      />

      {/* Bar 3 (Right, High positive, Coral Red) */}
      <rect
        x="53"
        y="35"
        width="6"
        height="25"
        rx="1"
        className="stroke-[#f15c67] fill-white"
        strokeWidth="2.3"
        style={{
          transition: 'height 0.4s ease 0.2s',
          height: isHovered ? '29px' : '25px',
          y: isHovered ? '31px' : '35px'
        }}
      />

      {/* Line Chart / SEO Trend overlay curving up (Coral) */}
      <path
        d="M30 55C38 52 42 45 54 39L64 45"
        className="stroke-[#f15c67]"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Search Magnifying Glass overlapping the laptop bottom right */}
      <g 
        className="transition-transform duration-500"
        style={{
          transform: isHovered ? 'translate(-2px, -2px) rotate(-10deg)' : 'none'
        }}
      >
        <circle
          cx="66"
          cy="56"
          r="6"
          className="stroke-[#1b3168] fill-white"
          strokeWidth="2.2"
        />
        <line
          x1="70.5"
          y1="60.5"
          x2="76"
          y2="66"
          className="stroke-[#1b3168]"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};

const UserRetentionIcon = ({ isHovered }) => {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="transition-transform duration-500 ease-out"
      style={{ transform: isHovered ? 'scale(1.08)' : 'scale(1)' }}
    >
      {/* Tablet border frame (Navy) */}
      <rect
        x="24"
        y="24"
        width="52"
        height="52"
        rx="6"
        className="stroke-[#1b3168] fill-white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Interactive Power / Home Button dot on side */}
      <line
        x1="76"
        y1="36"
        x2="76"
        y2="42"
        className="stroke-[#1b3168]"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Target bullseye rings inside (Coral Red and Navy) */}
      <circle
        cx="50"
        cy="44"
        r="14"
        className="stroke-[#1b3168]/20"
        strokeWidth="1.5"
        strokeDasharray="4 2"
      />
      <circle
        cx="50"
        cy="44"
        r="9"
        className="stroke-[#f15c67]/40"
        strokeWidth="2.1"
      />
      <circle
        cx="50"
        cy="44"
        r="4"
        className="fill-[#f15c67] stroke-[#f15c67]"
        strokeWidth="1"
      />

      {/* Radiating target click ripples (animated on hover) */}
      <circle
        cx="50"
        cy="44"
        r="20"
        className="stroke-[#f15c67] opacity-0"
        strokeWidth="1.5"
        style={{
          animation: isHovered ? 'rippleEffect 1.2s infinite ease-out' : 'undefined'
        }}
      />

      {/* Hand icon pointing finger up & touching center of target */}
      <g 
        className="transition-transform duration-300"
        style={{
          transform: isHovered ? 'translateY(-2px)' : 'none'
        }}
      >
        <path
          d="M50 44V54M50 54H46M50 54C52 54 53 55 53 56.5C53 58 52 59 50 59M50 59C52.5 59 53.5 60 53.5 61.5C53.5 63 52 64 49 64M49 64C51 64 52 65 52 66.5C52 68 50.5 69 47 69M47 69H42V59L47 52C48 50.5 49 49 49 47.5V44Z"
          className="stroke-[#1b3168] fill-white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Sleeve base line */}
        <path
          d="M40 73V69H48V73"
          className="stroke-[#1b3168]"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <style>{`
        @keyframes rippleEffect {
          0% { r: 10; opacity: 0.8; }
          100% { r: 24; opacity: 0; }
        }
      `}</style>
    </svg>
  );
};

// ==========================================
// SUB-COMPONENT: INTERACTIVE CARD RENDERER
// ==========================================

const ServiceCard = ({ service, index, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);

  const renderIcon = () => {
    switch (service.id) {
      case 'seo':
        return <SeoConsultancyIcon isHovered={isHovered} />;
      case 'optimization':
        return <SiteOptimizationIcon isHovered={isHovered} />;
      case 'rankings':
        return <PageRankingsIcon isHovered={isHovered} />;
      case 'retention':
        return <UserRetentionIcon isHovered={isHovered} />;
      default:
        return null;
    }
  };

  // Determine staggered offsets exactly as seen in the screenshot
  // Cards 1 and 3 are offset lower. Cards 2 and 4 are offset higher.
  const staggerClass = index % 2 === 0 
    ? 'lg:translate-y-16 lg:mt-6' // SEO (0) and Page Rankings (2) are lower
    : 'lg:translate-y-0';        // Site Optimization (1) and Retention (3) are higher

  return (
    <div
      id={`service-card-${service.id}`}
      className={`relative w-full max-w-[320px] bg-white rounded-[24px] px-8 pt-10 pb-12 text-center transition-all duration-500 ease-out cursor-pointer group overflow-hidden ${staggerClass}`}
      style={{
        boxShadow: isHovered 
          ? '0 30px 60px rgba(27, 49, 104, 0.12)' 
          : '0 15px 40px rgba(27, 49, 104, 0.04)',
        transform: isHovered 
          ? `translateY(${index % 2 === 0 ? '56px' : '-10px'}) scale(1.025)` 
          : undefined
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(service)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onSelect(service);
        }
      }}
    >
      {/* Sliding Gradient Overlay on Hover: bottom to top lazy rise */}
      <div 
        className="absolute inset-0 bg-gradient-to-t from-[#F9B233] to-[#FF4D3A] rounded-[24px] pointer-events-none transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] z-0"
        style={{
          transform: isHovered ? 'translateY(0)' : 'translateY(103%)',
        }}
      />

      {/* Curved Concentric Background Pattern matching the screenshot */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[240px] h-[140px] overflow-hidden pointer-events-none rounded-t-[24px] z-10 opacity-70">
        {/* Outer faint concentric arc */}
        <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 w-[200px] h-[200px] rounded-full border border-dashed border-[#e6ecf8]/80 transition-colors duration-700 group-hover:border-white/20"></div>
        {/* Inner concentric arc */}
        <div className="absolute top-[-25px] left-1/2 -translate-x-1/2 w-[150px] h-[150px] rounded-full bg-[#f1f5fd]/40 border border-slate-100/30 transition-all duration-700 group-hover:bg-white/10 group-hover:border-white/10"></div>
      </div>

      {/* Floating Sparkle Elements on Hover */}
      <div className="absolute inset-0 overflow-hidden rounded-[24px] pointer-events-none z-10">
        <div 
          className="absolute w-[6px] h-[6px] rounded-full bg-[#f15c67] transition-all duration-700 ease-out group-hover:bg-white"
          style={{
            top: isHovered ? '20%' : '10%',
            right: isHovered ? '15%' : '5%',
            opacity: isHovered ? 0.7 : 0,
            transform: isHovered ? 'scale(1.5)' : 'scale(0.5)'
          }}
        />
        <div 
          className="absolute w-[4px] h-[4px] rounded-full bg-[#1b3168] transition-all duration-500 ease-out group-hover:bg-white/70"
          style={{
            bottom: isHovered ? '25%' : '15%',
            left: isHovered ? '12%' : '4%',
            opacity: isHovered ? 0.6 : 0,
            transform: isHovered ? 'scale(1.5)' : 'scale(0.5)'
          }}
        />
      </div>

      {/* Icon Wrapper Cradle */}
      <div className="relative z-10 w-24 h-24 mx-auto mb-8 flex items-center justify-center">
        {/* Perfect cradle circle from screenshot */}
        <div className="absolute inset-0 rounded-full bg-linear-to-b from-[#f5f9ff] to-[#eef4ff]/50 border border-[#e5f0ff]/60 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8)] transition-all duration-500 group-hover:scale-105 group-hover:from-white/10 group-hover:to-white/5 group-hover:border-white/20" />
        <div className="relative z-10">
          {renderIcon()}
        </div>
      </div>

      {/* Grid Text Elements */}
      <h3 className="relative z-10 font-serif text-[1.4rem] font-medium leading-tight text-[#1b3168] mb-4 tracking-[-0.01em] transition-colors duration-700 ease-out group-hover:text-white">
        {service.title}
      </h3>

      <p className="relative z-10 font-sans text-[0.93rem] leading-relaxed text-[#4e5c80] px-1 line-clamp-4 select-none transition-colors duration-700 ease-out group-hover:text-white/90">
        {service.description}
      </p>

      {/* Interactive hover indicator pill */}
      <div 
        className="relative z-10 mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f15c67] tracking-wider uppercase transition-all duration-700 ease-out transform group-hover:text-white"
        style={{
          opacity: isHovered ? 1 : 0.6,
          transform: isHovered ? 'translateY(0)' : 'translateY(2px)'
        }}
      >
        <span>Explore Insights</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-700 group-hover:translate-x-1">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </div>
    </div>
  );
};

// ==========================================
// CORE EXPORTED GRID COMPONENT (MANAGES STATE)
// ==========================================

export default function CoreCapabilitiesGrid() {
  const [selectedService, setSelectedService] = useState(null);
  const [trafficInput, setTrafficInput] = useState(15000);
  const [toastMessage, setToastMessage] = useState(null);

  // Calculates the simulated output dynamically based on selected card metric
  const getSimulationResults = (service, currentTraffic) => {
    switch (service.id) {
      case 'seo':
        const boostedTraffic = Math.round(currentTraffic * 2.82);
        return {
          metric: 'Forecasted Traffic',
          value: boostedTraffic.toLocaleString('en-US') + ' / mo',
          description: 'A 182% increase in dynamic organic reach with structured semantic authority mapping.',
          percentage: '182% Increase'
        };
      case 'optimization':
        return {
          metric: 'LCP Page Load Speed',
          value: '0.8 Seconds',
          description: '4.8x faster load performance leading to a substantial drop in drop-offs and bouncing users.',
          percentage: '79.2% Speedup'
        };
      case 'rankings':
        const topPositions = Math.min(10, Math.round(currentTraffic * 0.04));
        return {
          metric: 'Top Search Results',
          value: `${topPositions} Key Terms on Pg. 1`,
          description: 'Secures primary real-estate for high-converting query terms within 30-45 cycles.',
          percentage: '92% Domain Cover'
        };
      case 'retention':
        const retentionRate = Math.round(currentTraffic * 0.12);
        return {
          metric: 'Recurring Buyers Growth',
          value: `+${retentionRate.toLocaleString('en-US')} active users`,
          description: 'Cultivates strong cohort stickiness and repeat behaviors via behavior-focused reward loops.',
          percentage: '84% Retention Lift'
        };
      default:
        return { metric: 'Default', value: 'N/A', description: '', percentage: '' };
    }
  };

  const handleCardSelect = (srv) => {
    setSelectedService(srv);
    if (srv.id === 'optimization') {
      setTrafficInput(15000);
    } else {
      setTrafficInput(25000);
    }
  };

  return (
    <div className="relative min-h-screen bg-linear-to-b from-[#f8fafc] via-[#f1f6fc] to-[#e8f1fc] text-[#1b3168] font-sans overflow-x-hidden pt-12 pb-24 -mt-21 selection:bg-[#f15c67]/20 selection:text-[#f15c67]">
      {/* BACKGROUND GRAPHICS: Recreating the abstract corporate-tech curves from the design mockup */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Curved waves and soft background radial gradients */}
        <div className="absolute top-[-10%] right-[-15%] w-[800px] h-[800px] rounded-full bg-radial from-[#e0ebfc]/70 to-transparent blur-3xl" />
        <div className="absolute bottom-[5%] left-[-15%] w-[900px] h-[900px] rounded-full bg-radial from-[#e6effc]/60 to-transparent blur-3xl" />
        
        {/* Interactive faint circular lines overlapping */}
        <svg className="absolute top-0 left-0 w-full h-full opacity-60" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20%" cy="15%" r="180" stroke="#d6e4f9" strokeWidth="1" fill="none" strokeDasharray="3 3" />
          <circle cx="20%" cy="15%" r="300" stroke="#c9ddfa" strokeWidth="0.8" fill="none" />
          <circle cx="85%" cy="30%" r="220" stroke="#d6e4f9" strokeWidth="1" fill="none" />
          <circle cx="85%" cy="30%" r="420" stroke="#c9ddfa" strokeWidth="0.5" fill="none" strokeDasharray="6 3" />
          
          {/* Wave line matching top left curves */}
          <path d="M-100,100 Q150,150 200,-50" stroke="#c9ddfa" strokeWidth="1.5" fill="none" />
          <path d="M-50,150 Q220,200 300,-20" stroke="#d6e4f9" strokeWidth="1" strokeDasharray="5 5" fill="none" />
        </svg>

        {/* Floating background decorative blur pills */}
        <div className="absolute top-12 left-12 w-28 h-28 rounded-full bg-linear-to-tr from-[#f15c67]/4 to-[#f15c67]/10 blur-xl" />
        <div className="absolute top-[45%] right-24 w-44 h-44 rounded-full bg-linear-to-tr from-[#1b3168]/2 to-[#1b3168]/6 blur-xl" />
      </div>

      {/* HEADER SECTION (To frame the grid gracefully) */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center mb-16 md:mb-20">
        {/* <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-linear-to-r from-[#1b3168]/6 to-[#1b3168]/2 border border-[#1b3168]/10 text-[#1b3168] text-xs font-semibold tracking-wider uppercase mb-5 shadow-[0_2px_10px_rgba(27,49,104,0.03)] font-sans">
          <Award size={13} className="text-[#f15c67] animate-pulse" />
          <span>Core Capabilities Grid</span>
        </div> */}
        
        <h1 className="font-serif text-4xl md:text-5xl lg:text-[3.2rem] font-medium tracking-tight text-[#11224f] leading-tight mb-6">
          High Performance Digital Growth
        </h1>
        
        <p className="max-w-2xl mx-auto font-sans text-base md:text-lg text-[#4e5c80] leading-relaxed">
          Unlock maximum online potential. Click any card to load detailed performance trends and calculate simulated ROI outputs instantly.
        </p>
      </header>

      {/* STAGGERED SHOWCASE GRID ROUTE BODY */}
      <main className="relative z-10 w-full max-w-[1360px] mx-auto px-6 lg:px-8">
        {/* Target Grid List */}
        <div 
          id="core-capabilities-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-10 pb-24 md:pb-36 justify-items-center w-full"
        >
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onSelect={handleCardSelect}
            />
          ))}
        </div>
      </main>

      {/* DETAIL DRAWER */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            {/* Backdrop shadow overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-[#0c1835]/40 backdrop-blur-xs cursor-pointer"
              onClick={() => setSelectedService(null)}
            />

            {/* Slide-over Content Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="relative w-full max-w-lg md:max-w-xl h-full bg-white shadow-[-10px_0_40px_rgba(12,24,53,0.15)] flex flex-col z-10"
            >
              {/* Drawer Title Header */}
              <div className="p-6 md:p-8 border-b border-slate-100 flex items-center justify-between bg-linear-to-r from-slate-50 to-[#f5f9ff]">
                <div>
                  <span className="text-[0.68rem] font-bold tracking-widest text-[#f15c67] uppercase mb-1 block">
                    {selectedService.category}
                  </span>
                  <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1b3168]">
                    {selectedService.title}
                  </h2>
                </div>
                
                <button 
                  onClick={() => setSelectedService(null)}
                  className="p-2.5 rounded-full hover:bg-slate-100 text-[#4e5c80] hover:text-[#1b3168] transition-colors duration-200 border border-transparent hover:border-slate-200 shadow-xs"
                  aria-label="Close drawer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Body Scroll */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
                {/* Visual Accent Box */}
                <div className="bg-[#f0f5ff]/60 border border-[#e2edff] rounded-2xl p-5 relative overflow-hidden">
                  <div className="absolute right-3 bottom-0 translate-y-3 opacity-15 text-[#1b3168]">
                    {selectedService.id === 'seo' && <Globe size={110} />}
                    {selectedService.id === 'optimization' && <Zap size={110} />}
                    {selectedService.id === 'rankings' && <TrendingUp size={110} />}
                    {selectedService.id === 'retention' && <Target size={110} />}
                  </div>
                  
                  <div className="relative z-10 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white border border-[#d6e3fc] flex items-center justify-center shadow-xs text-[#f15c67] shrink-0">
                      {selectedService.id === 'seo' && <Globe size={22} />}
                      {selectedService.id === 'optimization' && <Zap size={22} />}
                      {selectedService.id === 'rankings' && <TrendingUp size={22} />}
                      {selectedService.id === 'retention' && <Target size={22} />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-[#1b3168] mb-1">Standard Performance Benchmark</h4>
                      <p className="text-xs text-[#5c6e9c] leading-relaxed">
                        Through strict technical auditing and custom integration templates, we hit precise targets:
                      </p>
                      <div className="flex gap-4 mt-3">
                        <div>
                          <div className="text-xl font-bold font-serif text-[#1b3168]">{selectedService.metricValue}</div>
                          <div className="text-[0.62rem] tracking-wider uppercase font-semibold text-[#f15c67]">{selectedService.metricLabel}</div>
                        </div>
                        <div className="w-[1px] bg-slate-200 self-stretch" />
                        <div>
                          <div className="text-xl font-bold font-serif text-[#1b3168]">{selectedService.timeline.split(' ')[0]}</div>
                          <div className="text-[0.62rem] tracking-wider uppercase font-semibold text-[#5c6e9c]">Maturation Span</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* INTERACTIVE TRAFFIC & GROWTH FORECAST SIMULATOR */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Calculator size={18} className="text-[#f15c67]" />
                    <h3 className="text-base font-semibold text-[#1b3168]">Interactive Performance Simulator</h3>
                  </div>
                  
                  <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 md:p-6 space-y-5">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-xs font-semibold text-[#5c6e9c] uppercase tracking-wider flex items-center gap-1.5 font-sans">
                          <Sliders size={12} className="text-slate-400" />
                          Current Monthly Traffic
                        </label>
                        <span className="font-serif font-bold text-base text-[#1b3168]">
                          {trafficInput.toLocaleString('en-US')} visitors
                        </span>
                      </div>
                      
                      <input 
                        type="range" 
                        min="2000" 
                        max="100000" 
                        step="1000" 
                        value={trafficInput} 
                        onChange={(e) => setTrafficInput(parseInt(e.target.value))}
                        className="w-full accent-[#f15c67] h-1.5 bg-slate-200 rounded-lg cursor-pointer transition-all duration-150"
                      />
                      <div className="flex justify-between text-[0.65rem] text-slate-400 font-mono mt-1">
                        <span>2,000</span>
                        <span>50,000</span>
                        <span>100,000</span>
                      </div>
                    </div>

                    {/* Result Card displaying dynamic projection */}
                    <div className="bg-white border border-[#e5eefc] rounded-xl p-4 shadow-3xs relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-[#f15c67] animate-pulse" style={{ animationDuration: '3s' }} />
                      <div className="text-[0.68rem] tracking-wider font-bold text-[#f15c67] uppercase mb-1">
                        {getSimulationResults(selectedService, trafficInput).percentage} Projection
                      </div>
                      <div className="text-2xl md:text-3xl font-bold font-serif text-[#1b3168] mb-1">
                        {getSimulationResults(selectedService, trafficInput).value}
                      </div>
                      <div className="text-xs text-[#5c6e9c]">
                        {getSimulationResults(selectedService, trafficInput).metric}
                      </div>
                      <p className="text-xs text-slate-500 mt-3 leading-relaxed pt-3 border-t border-slate-100 italic">
                        &ldquo;{getSimulationResults(selectedService, trafficInput).description}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

                {/* STRATEGY DELIVERABLES */}
                <div className="space-y-3">
                  <h3 className="text-base font-semibold text-[#1b3168] flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                    Core Deliverables & Audits
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-2.5">
                    {selectedService.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors duration-200">
                        <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                        <span className="text-[0.88rem] leading-relaxed text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ACTION TIMELINE PROGRESS */}
                <div className="space-y-4">
                  <h3 className="text-base font-semibold text-[#1b3168] flex items-center gap-2">
                    <Clock size={18} className="text-[#1b3168]" />
                    Phased Rollout Strategy
                  </h3>
                  
                  <div className="relative pl-5 border-l border-slate-200 space-y-6 ml-2.5">
                    <div className="relative">
                      <div className="absolute left-[-25px] top-1 w-2.5 h-2.5 rounded-full bg-[#f15c67] ring-4 ring-[#f15c67]/10" />
                      <div className="text-xs font-bold uppercase text-[#f15c67] font-sans">Phase 1: Deep Exploratory Discovery</div>
                      <p className="text-xs text-[#5c6e9c] mt-0.5 leading-relaxed">Competitor telemetry audits, tag identification, and core performance indices.</p>
                    </div>
                    <div className="relative">
                      <div className="absolute left-[-25px] top-1 w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <div className="text-xs font-bold uppercase text-slate-700 font-sans">Phase 2: Structural Refactoring</div>
                      <p className="text-xs text-[#5c6e9c] mt-0.5 leading-relaxed">Direct implementation of optimizations, routing rules, and script injection filters.</p>
                    </div>
                    <div className="relative">
                      <div className="absolute left-[-25px] top-1 w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <div className="text-xs font-bold uppercase text-slate-700 font-sans">Phase 3: Telemetry Feedback Loop</div>
                      <p className="text-xs text-[#5c6e9c] mt-0.5 leading-relaxed">Continuous diagnostic ranking passes, adjustments, and performance report generation.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Drawer Footer controls */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-4">
                <button
                  onClick={() => setSelectedService(null)}
                  className="w-1/3 py-3 px-4 rounded-xl text-center text-sm font-semibold text-[#1b3168]/80 hover:text-[#1b3168] bg-white border border-slate-200 hover:border-slate-300 transition-colors duration-200"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setToastMessage(`Inquiry initiated for ${selectedService.title}! Our team is compiling your custom diagnostic dashboard.`);
                    setSelectedService(null);
                    setTimeout(() => setToastMessage(null), 4500);
                  }}
                  className="w-2/3 py-3 px-4 rounded-xl text-center text-sm font-semibold text-white bg-[#1b3168] hover:bg-[#12234c] shadow-[0_4px_15px_rgba(27,49,104,0.2)] transition-colors duration-200 flex items-center justify-center gap-1.5"
                >
                  <span>Build Custom Dashboard</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* TOAST NOTIFICATION WINDOW */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-white border border-[#e5eefc] rounded-2xl p-4 shadow-[0_20px_40px_rgba(27,49,104,0.15)] flex items-start gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
              <CheckCircle2 size={18} />
            </div>
            <div className="flex-1">
              <h5 className="font-semibold text-xs text-[#1b3168] uppercase tracking-wider font-sans">Inquiry Active</h5>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{toastMessage}</p>
            </div>
            <button 
              onClick={() => setToastMessage(null)}
              className="text-slate-400 hover:text-[#1b3168] p-1 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
