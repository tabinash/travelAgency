"use client";
import React, { useState } from 'react';
import { X } from 'lucide-react';

interface GalleryImage {
  url: string;
  title: string;
  category: string;
}

const GalleryCard = ({
  image,
  onClick
}: {
  image: GalleryImage;
  onClick: () => void;
}) => {
  return (
    <div
      className="group cursor-pointer relative overflow-hidden rounded-2xl h-[260px]"
      onClick={onClick}
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${image.url})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

      {/* Content Overlay */}
      <div className="absolute inset-0 p-5 flex flex-col justify-end">
        <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <p
            className="text-amber-400 text-xs font-normal mb-1"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {image.category}
          </p>
          <h3
            className="text-white text-lg font-semibold"
            style={{ fontFamily: 'Marcellus, serif' }}
          >
            {image.title}
          </h3>
        </div>
      </div>
    </div>
  );
};

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const galleryImages: GalleryImage[] = [
    {
      url: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80',
      title: 'Royal Bengal Tiger',
      category: 'Wildlife'
    },
    {
      url: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?w=800&q=80',
      title: 'Mount Everest',
      category: 'Mountains'
    },
    {
      url: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800&q=80',
      title: 'Boudhanath Stupa',
      category: 'Heritage'
    },
    {
      url: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&q=80',
      title: 'One-Horned Rhino',
      category: 'Wildlife'
    },
    {
      url: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80',
      title: 'Annapurna Range',
      category: 'Mountains'
    },
    {
      url: 'https://images.unsplash.com/photo-1597511921389-87adbd9f2f9a?w=800&q=80',
      title: 'Traditional Dance',
      category: 'Culture'
    },
    {
      url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
      title: 'Phewa Lake',
      category: 'Landscapes'
    },
    {
      url: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80',
      title: 'Bhaktapur Durbar',
      category: 'Heritage'
    },
    {
      url: 'https://images.unsplash.com/photo-1571898223382-0b2f7082d5d6?w=800&q=80',
      title: 'Himalayan Peaks',
      category: 'Mountains'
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

      <section className="bg-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <h2
              className="text-4xl font-normal mb-4"
              style={{ fontFamily: 'Marcellus, serif' }}
            >
              <span className="text-white">Moments Worth </span>
              <span className="text-amber-400">A Thousand Words</span>
            </h2>
            <p
              className="text-gray-300 text-sm max-w-3xl mx-auto font-light"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Nepal&apos;s beauty defies description. From golden hour at 5,000 meters to a tiger&apos;s gaze in Chitwan, these images capture what words can&apos;t—the raw, unfiltered magic of the Himalayas.
            </p>
          </div>

          {/* Gallery Grid (no filter) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <GalleryCard
                key={index}
                image={image}
                onClick={() => setSelectedImage(image)}
              />
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-amber-400 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>

            <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-auto rounded-2xl"
              />
              <div className="mt-5 text-center">
                <p
                  className="text-amber-400 text-sm font-normal mb-1"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {selectedImage.category}
                </p>
                <h3
                  className="text-white text-xl font-semibold"
                  style={{ fontFamily: 'Marcellus, serif' }}
                >
                  {selectedImage.title}
                </h3>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default Gallery;