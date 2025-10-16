"use client";
import React, { useState } from "react";

const CountryCard = ({
  image,
  name,
}: {
  image: string;
  name: string;
}) => {
  return (
    <div className="group cursor-pointer">
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-3xl h-[280px] mb-4">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      </div>

      {/* Destination Name */}
      <h3
        className="text-slate-900 text-xl font-semibold text-center"
        style={{ fontFamily: "Marcellus, serif" }}
      >
        {name}
      </h3>
    </div>
  );
};

const DestinationHighlights = () => {
  const [activeSlide, setActiveSlide] = useState(0);

const destinations = [
  {
    name: "Kathmandu Essence",
    image:
      "https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=800&q=80",
    description:
      "Stroll through courtyards of carved wood and ancient whispers — where every corner tells a legend.",
  },
  {
    name: "Pokhara Serenity",
    image:
      "https://images.unsplash.com/photo-1576948187290-457c015b3bff?auto=format&fit=crop&w=800&q=80",
    description:
      "Watch the Himalayas ripple on Phewa Lake’s surface. A calm that redefines the word ‘escape’.",
  },
  {
    name: "Skyline to Everest",
    image:
      "https://images.unsplash.com/photo-1673505413397-0cd0dc4f5854?auto=format&fit=crop&w=800&q=80",
    description:
      "Touch the clouds on a mountain flight — a breathtaking dance above the world’s highest peaks.",
  },
  {
    name: "Chitwan Wilderness",
    image:
      "https://plus.unsplash.com/premium_photo-1686310335921-38acc0679321?auto=format&fit=crop&w=800&q=80",
    description:
      "Ride into emerald jungles where rhinos roam and sunsets melt into the Rapti River’s glow.",
  },
];




  return (
    <>
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />

      <section className="relative bg-white  py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">


        {/* Content */}
        <div className="max-w-5xl mx-auto relative">
          {/* Header */}
          <div className="text-center mb-16">
         <h2
  className="text-3xl md:text-4xl lg:text-[42px] font-normal mb-5 leading-tight"
  style={{ fontFamily: "Marcellus, serif", letterSpacing: "0.02em" }}
>
  <span className="text-slate-900">Limited Days, </span>
  <span className="text-amber-400">Limitless Wonders</span>
</h2>
<p
  className="text-slate-800 text-[13px] md:text-[14px] max-w-3xl mx-auto font-light leading-relaxed"
  style={{ fontFamily: "Nunito, sans-serif" }}
>
  Whether you’re here for a short escape or a spontaneous detour, these curated
  mini-journeys offer Nepal’s heart in just a few unforgettable moments. 
  Perfect for those who crave depth, not duration.
</p>

          </div>

          {/* Destination Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {destinations.map((place, index) => (
              <CountryCard key={index} {...place} />
            ))}
          </div>

          {/* Slider Navigation */}
          <div className="flex items-center justify-center gap-3">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                className="group flex items-center gap-2"
              >
                <div
                  className={`h-0.5 transition-all duration-300 ${
                    activeSlide === index
                      ? "w-12 bg-black"
                      : "w-6 bg-gray-600"
                  }`}
                />
                <div
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeSlide === index
                      ? "bg-black scale-125"
                      : "bg-gray-600"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default DestinationHighlights;