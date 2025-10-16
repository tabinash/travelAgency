"use client";
import React from "react";
import { Heart, MapPin, Navigation } from "lucide-react";

interface HikingDestinationProps {
  image: string;
  title: string;
  visitingPlaces: string;
  description: string;
  rating: number;
}

const HikingDestinationCard = ({
  image,
  title,
  visitingPlaces,
  description,
  rating,
}: HikingDestinationProps) => {
  return (
    <div className="group cursor-pointer">
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-3xl h-[320px]">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Overlay Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between">
          {/* Top Icons */}
          <div className="flex justify-end items-start gap-3">
            <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors rounded-full p-2">
              <MapPin className="w-4 h-4 text-white" />
            </button>
            <button className="text-white hover:text-red-500 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Content */}
          <div>
            {/* Star Rating */}
            <div className="flex gap-1 mb-3">
              {[...Array(5)].map((_, index) => (
                <svg
                  key={index}
                  className={`w-4 h-4 ${
                    index < rating ? "fill-yellow-400" : "fill-white/30"
                  }`}
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>

            {/* Title and Places */}
            <div className="mb-2">
              <h3
                className="text-white text-xl font-semibold mb-1"
                style={{ fontFamily: "Cinzel, serif" }}
              >
                {title}
              </h3>
              <p
                className="text-white/80 text-xs"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {visitingPlaces}
              </p>
            </div>

            {/* Description */}
            <p
              className="text-white/90 text-sm font-light"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {description}
            </p>

            {/* Bottom Icons */}
            <div className="flex gap-3 mt-3">
              <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors rounded-full p-2">
                <MapPin className="w-4 h-4 text-white" />
              </button>
              <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors rounded-full p-2">
                <Navigation className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TrekkingAdventures = () => {
  const hikingDestinations = [
    {
      image:
        "https://media.istockphoto.com/id/478627080/photo/evening-view-of-ama-dablam.webp?a=1&b=1&s=612x612&w=0&k=20&c=3LZbg7zQu6Ajt_r0z301QraM5hjLC9AsfbloGFTH7H4=",
      title: "Everest Base Camp Trek",
      visitingPlaces: "( 5,364m • Khumbu Region )",
      description:
        "Trek to the base of the world's tallest mountain through Sherpa villages, suspension bridges, and majestic glaciers. A journey that tests your endurance and rewards your spirit.",
      rating: 5,
    },
    {
      image:
        "https://images.unsplash.com/photo-1574930220106-c8d35aa7b452?auto=format&fit=crop&q=60&w=500",
      title: "Annapurna Circuit Trek",
      visitingPlaces: "( 5,416m • Thorong La Pass )",
      description:
        "Circle the legendary Annapurna range, crossing high passes, deep gorges, and sacred valleys — a trek that captures Nepal’s incredible diversity in one unforgettable trail.",
      rating: 5,
    },
    {
      image:
        "https://media.istockphoto.com/id/1419286766/photo/annapurna-i-annapurna-conservation-area-himalaya-nepal.webp?a=1&b=1&s=612x612&w=0&k=20&c=9VtHUd2pg55PCatw8YpttvdwMKaSDFDjQFX7c6_Wdxw=",
      title: "Langtang Valley Trek",
      visitingPlaces: "( 3,800m • Tamang Heritage )",
      description:
        "A short yet soulful Himalayan escape — trek through pine forests, yak pastures, and serene monasteries just north of Kathmandu Valley.",
      rating: 4,
    },
  ];

  return (
    <>
      {/* Import Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <section className="relative w-full bg-black">
        {/* Hero Section */}
        <div className="relative w-full h-[460px] overflow-hidden">
          {/* Background Mountain Image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
              alt="Mountain peaks"
              className="w-full h-full object-cover object-center"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
          </div>

          {/* Content Grid */}
          <div className="relative h-full max-w-7xl mx-auto px-8 grid grid-cols-2 gap-12 items-center">
            {/* Left Side - Title */}
            <div>
              <h1
                className="text-8xl font-bold leading tracking-wide"
                style={{ fontFamily: "Dancing Script, cursive" }}
              >
                <span className="text-amber-400">Trek Into</span>
                <br />
                <span className="text-amber-400">The Clouds</span>
              </h1>
            </div>

            {/* Right Side - Description and Button */}
            <div className="flex flex-col items-end text-right">
              <p
                className="text-white text-base font-light leading-relaxed mb-6 max-w-md"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Nepal’s trails are more than routes — they’re life-changing experiences.
                From snow-dusted ridges to hidden valleys, every journey reveals stories
                of courage, nature, and spirit. Trek with our certified local guides and
                discover the Himalayas at your own pace.
              </p>

              <button
                className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-medium text-base px-10 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-amber-400/50"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                View All Treks
              </button>
            </div>
          </div>

          {/* Location Pin Decoration */}
          <div className="absolute top-12 right-12">
            <div className="relative">
              <svg className="absolute -top-8 -left-16 w-24 h-16" viewBox="0 0 100 60">
                <path
                  d="M 10 30 Q 30 10, 50 25 Q 70 40, 90 20"
                  stroke="white"
                  strokeWidth="1.5"
                  fill="none"
                  strokeDasharray="3,4"
                  opacity="0.6"
                />
              </svg>
              <MapPin className="w-10 h-10 text-white fill-white drop-shadow-lg" />
            </div>
          </div>
        </div>

        {/* Destinations Section */}
        <div className="max-w-5xl mx-auto py-16 px-8">
          <div className="mb-12">
            <p
              className="text-gray-300 text-sm leading-relaxed font-light"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Trekking with us means walking with purpose. We support local guides,
              promote eco-conscious travel, and ensure every step uplifts mountain
              communities. From gentle cultural hikes to demanding expeditions, every
              journey is crafted with care and respect for the Himalayas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hikingDestinations.map((destination, index) => (
              <HikingDestinationCard key={index} {...destination} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default TrekkingAdventures;
