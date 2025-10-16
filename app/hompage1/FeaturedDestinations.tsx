import React from 'react';
import { Heart, MapPin, Navigation } from 'lucide-react';

interface DestinationCardProps {
  image: string;
  title: string;
  visitingPlaces: string;
  description: string;
  rating: number;
}

const DestinationCard = ({ 
  image, 
  title, 
  visitingPlaces, 
  description,
  rating 
}: DestinationCardProps) => {
  return (
    <div className="group cursor-pointer">
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-3xl h-[300px] shadow-lg shadow-slate-200 hover:shadow-xl hover:shadow-slate-300 transition-shadow duration-300">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${image})` }}
        />
        {/* Light overlay - warmer, softer */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-800/50 to-transparent" />
        
        {/* Content Overlay */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between">
          {/* Top Icons */}
          <div className="flex justify-between items-start">
            {/* Star Rating */}
            <div className="flex gap-1">
              {[...Array(5)].map((_, index) => (
                <svg
                  key={index}
                  className={`w-4 h-4 ${index < rating ? 'fill-amber-400 text-amber-400' : 'fill-white/30 text-white/30'}`}
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            
            {/* Heart Icon */}
            <button className="text-white hover:text-red-400 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>
          
          {/* Bottom Content */}
          <div>
            {/* Title and Places */}
            <div className="mb-3">
              <h3 
                className="text-white text-2xl font-semibold mb-1"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                {title}
              </h3>
              <p 
                className="text-amber-200 text-xs font-medium"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                {visitingPlaces}
              </p>
            </div>
            
            {/* Description */}
            <p 
              className="text-white/95 text-sm mb-3 font-light"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              {description}
            </p>
            
            {/* Bottom Icons */}
            <div className="flex gap-3">
              <button className="bg-white/25 backdrop-blur-sm hover:bg-white/35 transition-colors rounded-full p-2">
                <MapPin className="w-4 h-4 text-white" />
              </button>
              <button className="bg-white/25 backdrop-blur-sm hover:bg-white/35 transition-colors rounded-full p-2">
                <Navigation className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeaturedDestinationsLight = () => {
  const destinations = [
    {
      image: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800&q=80',
      title: 'Kathmandu Valley',
      visitingPlaces: '( 30+ UNESCO Sites )',
      description: 'The cultural heart of Nepal – where temples whisper legends and every street tells a story of devotion and art.',
      rating: 5
    },
    {
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
      title: 'Pokhara',
      visitingPlaces: '( 20+ Lakes & Peaks )',
      description: 'Wake up to the Himalayas in your window and glide above turquoise lakes – Pokhara is where serenity takes flight.',
      rating: 5
    },
    {
      image: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?w=800&q=80',
      title: 'Chitwan National Park',
      visitingPlaces: '( 68 Mammal Species )',
      description: 'Step into the wild and feel the thrill of the jungle – home to rhinos, tigers, and memories that roar for a lifetime.',
      rating: 4
    },
    {
      image: 'https://images.unsplash.com/photo-1571898223382-0b2f7082d5d6?w=800&q=80',
      title: 'Lumbini',
      visitingPlaces: '( 2,600 Years of Peace )',
      description: 'A sacred land of calm and compassion – walk where the Buddha was born and let peace embrace your soul.',
      rating: 5
    },
    {
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80',
      title: 'Nagarkot',
      visitingPlaces: '( 8,848m Views )',
      description: 'Watch the first rays of dawn kiss Everest – Nagarkot is Nepal sunrise balcony above the clouds.',
      rating: 4
    },
    {
      image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80',
      title: 'Bhaktapur',
      visitingPlaces: '( 500+ Year Heritage )',
      description: 'A living museum of Newar culture – where brick courtyards, carved windows, and pottery wheels spin through time.',
      rating: 5
    }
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
      
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 
              className="text-4xl font-normal mb-6"
              style={{ fontFamily: 'Marcellus, serif' }}
            >
              <span className="text-slate-800">Top Travel Destinations of </span>
              <span className="text-amber-400">Nepal</span>
            </h2>
            <p 
              className="text-slate-700 text-sm max-w-3xl mx-auto font-normal"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              From snow-capped peaks to steamy jungles, Nepal is a land where adventure meets serenity. 
              Explore these breathtaking destinations – each offering its own rhythm of nature, heritage, and wonder.
            </p>
          </div>
          
          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((destination, index) => (
              <DestinationCard
                key={index}
                {...destination}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default FeaturedDestinationsLight;