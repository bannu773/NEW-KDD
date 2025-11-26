import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { AppDefinition, AppView } from '../types';
import { APPS } from '../constants';

interface LandingPageProps {
  onSelectApp: (appId: AppView) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onSelectApp }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" }
      });

      // 1. Title Animation
      tl.from(titleRef.current, {
        y: -50,
        opacity: 0,
        duration: 1,
      });

      // 2. Cards Entry
      // Use fromTo to ensure a clean starting state and avoid conflicts
      tl.fromTo(".app-card", 
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.1,
          ease: "back.out(1.2)" 
        },
        "-=0.6" // Slight overlap with title animation
      );

      // 3. Continuous Floating Animation
      // This runs after the entry animation completes.
      tl.to(".app-card", {
        y: -10,
        duration: 2.5,
        ease: "sine.inOut",
        stagger: {
          each: 0.15,
          yoyo: true,
          repeat: -1
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCardClick = (appId: AppView) => {
    // Exit animation
    gsap.to(containerRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        onComplete: () => onSelectApp(appId)
    });
  };

  return (
    <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col justify-center min-h-[calc(100vh-80px)]">
      <div className="text-center mb-16">
        <h1 ref={titleRef} className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#43b049] via-white to-[#14487f]">
            Welcome to Nexus
          </span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
          Your centralized workspace for AI, analytics, and system management.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {APPS.map((app) => (
          <div
            key={app.id}
            // Removed 'transition-all' to prevent conflict with GSAP transform updates.
            // Using specific transitions for hover effects ensures smooth performance.
            className={`app-card group relative bg-[#1e293b]/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 
              hover:bg-[#1e293b]/60 transition-colors duration-300 cursor-pointer overflow-hidden shadow-2xl 
              hover:shadow-emerald-500/10 flex flex-col`}
            onClick={() => handleCardClick(app.id)}
          >
            {/* Hover Gradient Effect */}
            <div className={`absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                 style={{ 
                     backgroundImage: `linear-gradient(to bottom right, ${app.color}10, transparent, ${app.color}10)`
                 }}
            />
            
            <div className="relative z-10 flex flex-col h-full">
              {/* Icon Container */}
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                style={{ backgroundColor: `${app.color}20`, color: app.color }}
              >
                {app.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#43b049] transition-colors">
                {app.title}
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                {app.description}
              </p>

              <div className="flex items-center text-xs font-bold uppercase tracking-wider text-white/40 group-hover:text-white transition-colors">
                <span>Open App</span>
                <svg className="w-3 h-3 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};