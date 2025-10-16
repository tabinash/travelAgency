'use client';

import React, { useState } from 'react';
import { Mountain, MapPin, Heart } from 'lucide-react';

interface FontCombination {
  name: string;
  source: string;
  h1: string;
  h2: string;
  body: string;
  accent: string;
}

type FontCombinations = {
  [key: string]: FontCombination;
};

const FontShowcase: React.FC = () => {
  const [selectedCombo, setSelectedCombo] = useState<string>('combo5');

  const fontCombinations: FontCombinations = {
    combo5: {
      name: 'Luxurious & Sophisticated',
      source: 'Google Fonts',
      h1: 'Cinzel',
      h2: 'Cormorant Garamond',
      body: 'Lora',
      accent: 'Josefin Sans'
    },
    combo6: {
      name: 'Adobe Fonts - Editorial',
      source: 'Adobe Fonts',
      h1: 'Acumin Pro',
      h2: 'Proxima Nova',
      body: 'Myriad Pro',
      accent: 'Futura PT'
    },
    combo7: {
      name: 'Adobe Fonts - Elegant',
      source: 'Adobe Fonts',
      h1: 'Baskerville',
      h2: 'Garamond Premier Pro',
      body: 'Adobe Caslon Pro',
      accent: 'Trajan Pro'
    },
    combo8: {
      name: 'Bunny Fonts - Modern',
      source: 'Bunny Fonts',
      h1: 'Outfit',
      h2: 'Work Sans',
      body: 'Public Sans',
      accent: 'Space Grotesk'
    },
    combo9: {
      name: 'Bunny Fonts - Warm',
      source: 'Bunny Fonts',
      h1: 'Fraunces',
      h2: 'DM Sans',
      body: 'IBM Plex Sans',
      accent: 'Commissioner'
    },
    combo10: {
      name: 'FontShare - Creative',
      source: 'FontShare',
      h1: 'Satoshi',
      h2: 'Cabinet Grotesk',
      body: 'General Sans',
      accent: 'Chillax'
    },
    combo11: {
      name: 'FontShare - Bold',
      source: 'FontShare',
      h1: 'Clash Display',
      h2: 'Switzer',
      body: 'Sentient',
      accent: 'Supreme'
    },
    combo12: {
      name: 'System Fonts - Native',
      source: 'System Fonts',
      h1: '-apple-system, BlinkMacSystemFont, "Segoe UI"',
      h2: 'system-ui, sans-serif',
      body: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      accent: 'system-ui, sans-serif'
    },
    combo13: {
      name: 'IndoFoundry - Modern Heritage',
      source: 'Indian Type Foundry',
      h1: 'Poppins',
      h2: 'Recursive',
      body: 'Manrope',
      accent: 'Epilogue'
    },
    combo14: {
      name: 'IndoFoundry - Editorial',
      source: 'Indian Type Foundry',
      h1: 'Spectral',
      h2: 'Sora',
      body: 'Archivo',
      accent: 'Lexend'
    },
    combo15: {
      name: 'IndoFoundry - Contemporary',
      source: 'Indian Type Foundry',
      h1: 'Plus Jakarta Sans',
      h2: 'Red Hat Display',
      body: 'Red Hat Text',
      accent: 'Space Mono'
    }
  };

  const combo = fontCombinations[selectedCombo];

  return (
    <>
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Montserrat:wght@400;500;600;700&family=Open+Sans:wght@300;400;600&family=Raleway:wght@400;500;600;700&family=Bebas+Neue&family=Oswald:wght@400;500;600;700&family=Roboto:wght@300;400;500;700&family=Poppins:wght@300;400;500;600;700;800&family=Merriweather:wght@400;700;900&family=Lato:wght@300;400;700&family=Source+Sans+Pro:wght@300;400;600&family=Crimson+Text:wght@400;600;700&family=Nunito:wght@400;600;700;800&family=Inter:wght@300;400;500;600&family=Quicksand:wght@400;500;600;700&family=Cinzel:wght@400;600;700;900&family=Cormorant+Garamond:wght@400;600;700&family=Lora:wght@400;600;700&family=Josefin+Sans:wght@300;400;600;700&family=Spectral:wght@400;600;700;800&family=Recursive:wght@400,500,600,700&family=Manrope:wght@300,400,500,600&family=Epilogue:wght@400,500,600,700&family=Sora:wght@400,500,600,700&family=Archivo:wght@300,400,600&family=Lexend:wght@400,500,600&family=Plus+Jakarta+Sans:wght@400,500,600,700,800&family=Red+Hat+Display:wght@400,600,700,900&family=Red+Hat+Text:wght@400,500,600&family=Space+Mono:wght@400,700&display=swap" rel="stylesheet" />
      
      {/* Bunny Fonts (Privacy-friendly Google Fonts alternative) */}
      <link rel="preconnect" href="https://fonts.bunny.net" />
      <link href="https://fonts.bunny.net/css?family=outfit:400,600,700,800|work-sans:400,500,600,700|public-sans:300,400,600|space-grotesk:400,500,600,700|fraunces:400,600,700,900|dm-sans:400,500,700|ibm-plex-sans:300,400,600|commissioner:400,500,600,700" rel="stylesheet" />
      
      {/* Adobe Fonts (Note: These require Adobe Fonts subscription/project) */}
      <link rel="stylesheet" href="https://use.typekit.net/demo.css" />
      
      {/* FontShare Fonts */}
      <link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&f[]=cabinet-grotesk@400,500,700,800&f[]=general-sans@400,500,600,700&f[]=chillax@400,500,600,700&f[]=clash-display@400,600,700&f[]=switzer@400,500,600,700&f[]=sentient@400,500,700&f[]=supreme@400,500,700&display=swap" rel="stylesheet" />
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
        <div className="max-w-7xl mx-auto">

          {/* Font Combination Selector */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Choose Your Font Combination</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {Object.entries(fontCombinations).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCombo(key)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    selectedCombo === key
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="font-semibold text-gray-800 text-sm mb-1">{value.name}</div>
                  <div className="text-xs text-blue-600 font-medium mb-2">{value.source}</div>
                  <div className="text-xs text-gray-500">
                    <div className="truncate">H1: {value.h1}</div>
                    <div className="truncate">Body: {value.body}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Font Preview Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="mb-8 pb-6 border-b border-gray-200">
              <div className="text-sm text-gray-600 mb-2">
                Current Combination: <span className="font-semibold">{combo.name}</span>
                <span className="ml-3 text-blue-600">({combo.source})</span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                <span>H1: {combo.h1}</span>
                <span>H2/H3: {combo.h2}</span>
                <span>Body: {combo.body}</span>
                <span>Accent: {combo.accent}</span>
              </div>
            </div>

  
            {/* H1 Variations */}
            <div className="mb-12">
              <div className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wide">H1 Heading Variations</div>
              <h1 style={{ fontFamily: combo.h1 }} className="text-5xl font-bold text-gray-900 mb-4">
                Journey Through the Himalayas
              </h1>
              <h1 style={{ fontFamily: combo.h1 }} className="text-4xl font-semibold text-gray-800 mb-4">
                Explore Kathmandu Valley
              </h1>
              <h1 style={{ fontFamily: combo.h1 }} className="text-6xl font-black text-gray-900">
                Mount Everest Awaits
              </h1>
            </div>

            {/* H2 and H3 Variations */}
            <div className="mb-12 grid md:grid-cols-2 gap-8">
            
              
              <div>
                <div className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wide">H3 Headings</div>
                <h3 style={{ fontFamily: combo.h2 }} className="text-2xl font-semibold text-gray-800 mb-3">
                  Annapurna Circuit Trek
                </h3>
                <h3 style={{ fontFamily: combo.h2 }} className="text-xl font-bold text-gray-700 mb-3">
                  Pokhara: City of Lakes
                </h3>
                <h3 style={{ fontFamily: combo.h2 }} className="text-xl font-medium text-gray-600">
                  Chitwan National Park
                </h3>
              </div>
            </div>

            {/* Body Text and Paragraphs */}
            <div className="mb-12">
              <div className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wide">Body Text & Paragraphs</div>
              <p style={{ fontFamily: combo.body }} className="text-lg text-gray-700 mb-4 leading-relaxed">
                Nepal is home to eight of the world's ten tallest mountains, including Mount Everest, the highest point on Earth. The country's diverse geography ranges from the fertile plains of the Terai to the high Himalayas, offering travelers an unparalleled variety of landscapes and experiences.
              </p>
              <p style={{ fontFamily: combo.body }} className="text-base text-gray-600 mb-4 leading-relaxed">
                The Kathmandu Valley alone boasts seven UNESCO World Heritage Sites, including ancient palace squares, Buddhist stupas, and Hindu temples. Each site tells the story of Nepal's rich cultural tapestry, woven through centuries of art, architecture, and spiritual devotion.
              </p>
              <p style={{ fontFamily: combo.body }} className="text-sm text-gray-500 leading-relaxed">
                Whether you're seeking spiritual enlightenment, mountain adventures, or cultural immersion, Nepal offers something for every traveler. From the bustling streets of Thamel to the serene monasteries of the mountains, every moment in Nepal is a discovery.
              </p>
            </div>

       
    

            {/* Quote Section */}
            <div className="mb-12 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-8 border-l-4 border-orange-400">
              <blockquote style={{ fontFamily: combo.h1 }} className="text-2xl md:text-3xl font-semibold text-gray-800 mb-3 italic">
                "The mountains are calling and I must go"
              </blockquote>
              <p style={{ fontFamily: combo.accent }} className="text-sm text-gray-600 font-medium">
                — Every traveler visiting Nepal
              </p>
            </div>

            {/* Small Text and Labels */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wide">Small Text & Labels</div>
              <div className="space-y-3">
                <div>
                  <span style={{ fontFamily: combo.accent }} className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    Featured Tour
                  </span>
                </div>
                <div>
                  <span style={{ fontFamily: combo.body }} className="text-sm text-gray-600">
                    Duration: 12 days | Difficulty: Moderate | Best Season: March-May, Sept-Nov
                  </span>
                </div>
                <div>
                  <span style={{ fontFamily: combo.body }} className="text-xs text-gray-500 italic">
                    *Prices subject to change based on season and group size
                  </span>
                </div>
              </div>
            </div>
          </div>

  
        </div>
      </div>
    </>
  );
};

export default FontShowcase;