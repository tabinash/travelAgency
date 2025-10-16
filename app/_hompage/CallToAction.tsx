"use client";
import React from "react";
import Image from "next/image";
import { ArrowRight, Phone, Mail } from "lucide-react";

const CallToAction = () => {
  return (
    <>
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <section className="relative w-full h-[500px] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&q=80&auto=format&fit=crop"
            alt="Trekking in Nepal Himalayas"
            fill
            className="object-cover"
            priority
          />

          {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black" />

          {/* <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" /> */}
        </div>

        {/* Content */}
        <div className="relative h-full flex items-center">
          <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 gap-8">
            {/* Left side - reserved for background subject */}
            <div></div>

            {/* Right side - CTA content */}
            <div className="flex flex-col justify-center pb-16">
              {/* Urgent Heading */}
             <h1
                className="text-4xl font-normal leading-tight mb-4"
                style={{ fontFamily: "Marcellus, serif" }}
              >
                <span className="text-white">Every Great Story </span>
                <span className="text-amber-400">Begins With a Step</span>
              </h1>

              {/* Description */}
              <p
                className="text-white text-sm font-semibold leading-relaxed mb-6"
                style={{ fontFamily: "Nunito, sans-serif" }}
              >
                Somewhere between the clouds and the trails, your story is waiting. 
                The mountains don’t rush — they whisper. 
                Let us craft your journey through Nepal’s timeless beauty — 
                one path, one heartbeat, one horizon at a time.
              </p>

              {/* Value Props - Quick bullets */}
              <div className="mb-8 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>
                  <p className="text-white/90 text-xs font-medium" style={{ fontFamily: "Nunito, sans-serif" }}>
                    Free consultation & custom itinerary
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>
                  <p className="text-white/90 text-xs font-medium" style={{ fontFamily: "Nunito, sans-serif" }}>
                    24/7 support from our local team
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>
                  <p className="text-white/90 text-xs font-medium" style={{ fontFamily: "Nunito, sans-serif" }}>
                    Best price guarantee & flexible booking
                  </p>
                </div>
              </div>

              {/* Primary & Secondary CTA Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  className="group bg-amber-400 hover:bg-amber-500 text-black font-bold text-sm px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-amber-400/50 flex items-center justify-center gap-2"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Book Your Adventure Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Secondary Options */}
                <div className="flex gap-3">
                  <a
                    href="tel:+9771234567890"
                    className="flex-1 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/30 text-white font-semibold text-xs px-4 py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
                    style={{ fontFamily: "Nunito, sans-serif" }}
                  >
                    <Phone className="w-4 h-4" />
                    Call Us
                  </a>
                  <a
                    href="mailto:info@nepaltrails.com"
                    className="flex-1 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/30 text-white font-semibold text-xs px-4 py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
                    style={{ fontFamily: "Nunito, sans-serif" }}
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                </div>
              </div>

              {/* Trust Badge */}
              <p
                className="text-white/60 text-xs mt-4 text-center"
                style={{ fontFamily: "Nunito, sans-serif" }}
              >
                ✓ Trusted by 5,000+ travelers • Certified by Nepal Tourism Board
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CallToAction;