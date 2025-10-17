"use client";
import React, { useState } from 'react';

interface Review {
  quote: string;
  name: string;
  role: string;
  rating: number;
}

const ReviewCard = ({ quote, name, role, rating }: Review) => {
  return (
    <div className="group cursor-pointer">
      {/* Card Container */}
      <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 h-[240px] mb-6 flex flex-col justify-center transition-all duration-300 hover:bg-white/15">
        {/* Quote Icon */}
        <div className="text-white/30 text-6xl font-serif mb-4 leading-none">&apos;</div>
        
        {/* Stars */}
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, index) => (
            <svg
              key={index}
              className={`w-4 h-4 ${index < rating ? 'fill-yellow-400' : 'fill-white/30'}`}
              viewBox="0 0 24 24"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>
        
        {/* Review Text */}
        <p 
          className="text-white text-sm font-light leading-relaxed"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        >
          {quote}
        </p>
      </div>
      
      {/* Reviewer Info */}
      <div className="text-center">
        <h3 
          className="text-white text-xl font-semibold mb-1"
          style={{ fontFamily: 'Marcellus, serif' }}
        >
          {name}
        </h3>
        <p 
          className="text-gray-400 text-sm font-light"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        >
          {role}
        </p>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  
const reviews: Review[] = [
  {
    quote:
      "I thought I came to see mountains — but I found something deeper. Every sunrise over the Himalayas reminded me how small and alive we truly are. Nepal doesn’t just show you beauty, it humbles you with it.",
    name: "Clara Nguyen",
    role: "Traveler & Photographer, Vietnam",
    rating: 5,
  },
  {
    quote:
      "From Kathmandu’s chaos to Pokhara’s calm, everything felt seamlessly woven together. The guides felt more like friends — sharing stories, laughter, and tea as if we’d known each other for years.",
    name: "James Foster",
    role: "Backpacker, Australia",
    rating: 5,
  },
  {
    quote:
      "I trekked solo, but never once felt alone. The team cared for every detail, and the mountains gave me the silence I didn’t know I needed. I left with a heart full of peace and a camera full of memories.",
    name: "Anika Sharma",
    role: "Solo Traveler, India",
    rating: 5,
  },
];


  return (
    <>
      {/* Import Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link 
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600&display=swap" 
        rel="stylesheet" 
      />
      
      <section className="relative  py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Mountain Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
            alt="Mountain background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        </div>

       

        {/* Main Content */}
        <div className="max-w-5xl mx-auto relative">
          {/* Header */}
          <div className="text-center mb-16">
          <h2 
  className="text-4xl font-normal mb-6 leading-tight"
  style={{ fontFamily: 'Marcellus, serif' }}
>
  <span className="text-white">Stories </span>
  <span className="text-amber-400">Beyond The Journey</span>
</h2>
<p 
  className="text-gray-300 text-sm max-w-3xl mx-auto font-light"
  style={{ fontFamily: 'Nunito, sans-serif' }}
>
  These are more than testimonials — they&apos;re echoes from trails, moments shared under Himalayan skies, and friendships that began on winding mountain paths.
</p>

          </div>
          
          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
            {reviews.slice(0, 2).map((review, index) => (
              <ReviewCard
                key={index}
                {...review}
              />
            ))}
          </div>

          {/* Slider Navigation */}
          <div className="flex items-center justify-center gap-3">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                className="group flex items-center gap-2"
                aria-label={`Go to slide ${index + 1}`}
              >
                <div 
                  className={`h-0.5 transition-all duration-300 ${
                    activeSlide === index 
                      ? 'w-12 bg-white' 
                      : 'w-6 bg-gray-600'
                  }`}
                />
                <div 
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeSlide === index 
                      ? 'bg-white scale-125' 
                      : 'bg-gray-600'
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

export default Testimonials;