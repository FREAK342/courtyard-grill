import React, { useState } from 'react';
import { Camera, X, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { RESTAURANT_CONFIG, GalleryItem } from '../config/restaurantConfig';

export const FoodGallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const openLightbox = (item: GalleryItem, index: number) => {
    setSelectedImage(item);
    setSelectedIndex(index);
  };

  const nextImage = () => {
    const nextIdx = (selectedIndex + 1) % RESTAURANT_CONFIG.gallery.length;
    setSelectedIndex(nextIdx);
    setSelectedImage(RESTAURANT_CONFIG.gallery[nextIdx]);
  };

  const prevImage = () => {
    const prevIdx =
      (selectedIndex - 1 + RESTAURANT_CONFIG.gallery.length) %
      RESTAURANT_CONFIG.gallery.length;
    setSelectedIndex(prevIdx);
    setSelectedImage(RESTAURANT_CONFIG.gallery[prevIdx]);
  };

  return (
    <section id="gallery" className="bg-[#0A0A0A] py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Bento Box */}
      <div className="charcoal-bg rounded-2xl border border-white/10 p-8 sm:p-10 mb-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.3em] ember-text uppercase mb-3">
          <Camera className="w-4 h-4 text-[#F27D26]" />
          <span>VISUAL GALLERY</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#E4E3E0] tracking-tight uppercase">
          CRAFT & CHARCOAL.
        </h2>
        <p className="text-xs sm:text-sm text-[#E4E3E0]/70 font-sans mt-3">
          A glimpse into the daily craft, sizzle, and atmosphere at Courtyard Grill.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {RESTAURANT_CONFIG.gallery.map((item, index) => (
          <div
            key={item.id}
            onClick={() => openLightbox(item, index)}
            className="group relative aspect-[4/3] charcoal-bg rounded-2xl border border-white/10 overflow-hidden cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 filter brightness-90 contrast-110"
              referrerPolicy="no-referrer"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
              <span className="text-[10px] font-bold ember-text uppercase tracking-widest mb-1">
                {item.category}
              </span>
              <h3 className="font-serif text-xl font-bold text-white uppercase tracking-wide">
                {item.title}
              </h3>
              <p className="text-xs text-[#E4E3E0]/80 font-sans mt-1">
                {item.caption}
              </p>
              <div className="mt-3 flex items-center text-[10px] font-bold ember-text tracking-wider uppercase">
                <Maximize2 className="w-3.5 h-3.5 mr-1.5" />
                View Full Image
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn">
          {/* Close button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-3 text-white/70 hover:text-white bg-[#151515] border border-white/20 rounded-full transition-colors z-50 cursor-pointer"
            aria-label="Close image lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Controls */}
          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 p-3 text-white/70 hover:text-white bg-[#151515] border border-white/20 rounded-full transition-colors z-50 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 p-3 text-white/70 hover:text-white bg-[#151515] border border-white/20 rounded-full transition-colors z-50 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Content Container */}
          <div className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center">
            <div className="relative overflow-hidden max-h-[70vh] rounded-2xl border border-white/20 bg-[#0A0A0A]">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[70vh] w-auto object-contain mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="text-center mt-4 max-w-xl">
              <span className="text-[10px] font-bold ember-text uppercase tracking-widest block mb-1">
                {selectedImage.category}
              </span>
              <h3 className="font-serif text-2xl font-bold text-white uppercase tracking-wider">
                {selectedImage.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#E4E3E0]/80 mt-1 font-sans">
                {selectedImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
