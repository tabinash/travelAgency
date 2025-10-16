"use client";
import React from 'react';
import { Play } from 'lucide-react';

const About = () => {
  return (
    <>
      {/* Import Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link 
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600&display=swap" 
        rel="stylesheet" 
      />
      
      <section className="bg-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              {/* Heading */}
              <h2 
                className="text-4xl font-normal leading-tight"
                style={{ fontFamily: 'Marcellus, serif' }}
              >
                <span className="text-white">Crafting Journeys, </span>
                <span className="text-amber-400">Rooted in Nepal</span>
              </h2>

              {/* Description Paragraph 1 */}
              <p 
                className="text-gray-300 text-sm font-light leading-relaxed"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                At <span className="text-amber-400 font-semibold">Sphiro Travels</span>, we believe travel is more than movement — it’s connection. 
                Born in the heart of Kathmandu, our team grew up with the mountains as our playground and the Himalayas as our teachers. 
                We know the trails, the stories, and the smiles that make Nepal unforgettable.
              </p>

              {/* Description Paragraph 2 */}
              <p 
                className="text-gray-300 text-sm font-light leading-relaxed"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                For over two decades, we’ve guided travelers across peaks, valleys, jungles, and ancient towns — blending authentic local insight with 
                modern comfort. Our certified guides, ethical trekking practices, and partnerships with family-run lodges ensure your adventure 
                uplifts both you and the communities you visit.
              </p>

              {/* Read More Button with Airplane Path */}
              <div className="relative pt-4">
                <button 
                  className="bg-amber-400 hover:bg-amber-500 text-black font-semibold text-sm px-8 py-3 rounded-full transition-all duration-300 flex items-center gap-2"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  <span>Discover Our Story</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>

       

                {/* Namaste Hands Decoration */}
                <div className="absolute -bottom-4 left-8 opacity-30">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-amber-400" fill="currentColor">
                    <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5zM12 7.5c1.38 0 2.5 1.12 2.5 2.5s-.12 2.5-2.5 2.5-2.5-1.12-2.5-2.5.12-2.5 2.5-2.5zm0 6c2.49 0 4.5-2.01 4.5-4.5S14.49 4.5 12 4.5 7.5 6.51 7.5 9c0 2.49 2.01 4.5 4.5 4.5z"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Side - Image with Overlay */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl h-[500px] group cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1576948187290-457c015b3bff?auto=format&fit=crop&q=60&w=500"
                  alt="Nepal Mountain Guide - Sphiro Travels"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 bg-amber-400/20 backdrop-blur-sm hover:bg-amber-400/30 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <Play className="w-10 h-10 text-white fill-white ml-1" />
                  </button>
                </div>

                {/* Agency Badge */}
                <div className="absolute top-4 left-4 bg-amber-400 text-black px-3 py-1 rounded-full text-xs font-semibold">
                  <span>🌏 Trusted Nepali Experts Since 2005</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
