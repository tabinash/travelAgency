"use client";
import React from 'react';
import { ArrowRight, Mountain, Compass, MapPin } from 'lucide-react';

const HeroLight = () => {
  return (
    <>
      {/* Import Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link 
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600;700&display=swap" 
        rel="stylesheet" 
      />
      
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-amber-50">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
            alt="Mountain landscape"
            className="w-full h-full object-cover"
          />
          {/* Light mode overlay - softer, warmer */}
<div className="absolute inset-0 bg-gradient-to-b from-amber-20/10 via-transparent to-amber-60/70" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Main Heading */}
          <h1 
            className="text-5xl md:text-6xl lg:text-7xl font-normal mb-8 leading-tight"
            style={{ fontFamily: 'Marcellus, serif' }}
          >
            <span className="text-white">Where Mountains </span>
            <br />
            <span className="text-amber-400">Touch The Sky</span>
          </h1>

          {/* Description */}
          <p 
            className="text-white text-base md:text-lg max-w-3xl mx-auto font-normal leading-relaxed mb-12"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            Welcome to Nepal—a land where ancient traditions meet breathtaking landscapes, where every journey becomes a story, and where the Himalayas aren't just mountains, they're legends waiting to be explored.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              className="group bg-amber-400 hover:bg-orange-700 text-white font-semibold text-sm px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2 shadow-lg shadow-amber-400/30 hover:shadow-xl hover:shadow-amber-400/40"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Begin Your Adventure
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button 
              className="bg-white hover:bg-amber-50 border-2 border-slate-300 hover:border-orange-400 text-slate-800 font-semibold text-sm px-8 py-4 rounded-full transition-all duration-300"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Explore More
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroLight;