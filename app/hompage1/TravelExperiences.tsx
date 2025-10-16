import React from 'react';
import { Heart, MapPin, Navigation } from 'lucide-react';

interface ExperienceCardProps {
  image: string;
  title: string;
  description: string;
  visitingPlaces: string;
  rating: number;
}

const ExperienceCard = ({ 
  image, 
  title, 
  description,
  visitingPlaces,
  rating 
}: ExperienceCardProps) => {
  return (
    <div className="group cursor-pointer">
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-3xl h-[280px] mb-5 shadow-lg shadow-slate-200 hover:shadow-xl hover:shadow-slate-300 transition-shadow duration-300">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-800/40 to-transparent" />
        
        {/* Overlay Icons */}
        <div className="absolute inset-0 p-5 flex flex-col justify-between">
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
            <p 
              className="text-amber-200 text-xs mb-3 font-medium"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              {visitingPlaces}
            </p>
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
      
      {/* Card Title and Description */}
      <div>
        <h3 
          className="text-slate-800 text-xl font-semibold mb-1.5"
          style={{ fontFamily: 'Marcellus, serif' }}
        >
          {title}
        </h3>
        <p 
          className="text-slate-600 text-[13px] font-light"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        >
          {description}
        </p>
      </div>
    </div>
  );
};

const TravelExperiencesLight = () => {
  const experiences = [
    {
      image: 'https://images.unsplash.com/photo-1597511921389-87adbd9f2f9a?w=800&q=80',
      title: 'Cultural Immersion',
      description: 'Step into the living heritage of Nepal – meditate with monks, spin prayer wheels, join vibrant street festivals, and live within centuries-old traditions.',
      visitingPlaces: '( Monasteries, Homestays, Heritage Towns )',
      rating: 5
    },
    {
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
      title: 'Wildlife Odyssey',
      description: 'Venture deep into Chitwan and Bardia, where the jungle comes alive with tigers, rhinos, elephants, and the songs of over 800 bird species.',
      visitingPlaces: '( National Parks, Safari Lodges, River Cruises )',
      rating: 4
    },
    {
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80',
      title: 'Gastronomic Trails',
      description: 'Follow your taste buds across Nepal – learn to cook momos, sip mountain tea, taste Newari feasts, and discover the stories behind every spice.',
      visitingPlaces: '( Cooking Classes, Tea Gardens, Local Markets )',
      rating: 4
    },
    {
      image: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800&q=80',
      title: 'Himalayan Trekker',
      description: 'Walk the ancient trails of the Himalayas, where every sunrise feels like a prayer and every step takes you closer to your own summit of peace.',
      visitingPlaces: '( Everest, Annapurna, Langtang Routes )',
      rating: 5
    },
    {
      image: 'https://images.unsplash.com/photo-1571898223382-0b2f7082d5d6?w=800&q=80',
      title: 'Spiritual Awakening',
      description: 'Trace the footsteps of sages – from the birthplace of Buddha to sacred caves and meditation retreats hidden in the misty hills.',
      visitingPlaces: '( Lumbini, Maratika Cave, Monastic Retreats )',
      rating: 5
    },
    {
      image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80',
      title: 'Adventure Seeker',
      description: 'For the wild-hearted – soar over lakes, raft Himalayan rapids, zip through forests, and find thrill where the sky meets the snow.',
      visitingPlaces: '( Paragliding, Rafting, Bungee, Mountain Biking )',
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
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl lg:text-[42px] font-normal mb-4 leading-tight"
              style={{ fontFamily: 'Marcellus, serif', letterSpacing: '0.02em' }}
            >
              <span className="text-slate-800">Choose Your </span>
              <span className="text-amber-400">Nepal Experience</span>
            </h2>
            <p 
              className="text-slate-700 text-[13px] md:text-[14px] max-w-3xl mx-auto leading-relaxed font-normal"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Whether your heart beats for culture, adventure, food, or faith – Nepal offers a journey that mirrors your soul. 
              Find the path that speaks to you, and let us make it unforgettable.
            </p>
          </div>
          
          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {experiences.map((experience, index) => (
              <ExperienceCard
                key={index}
                {...experience}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default TravelExperiencesLight;