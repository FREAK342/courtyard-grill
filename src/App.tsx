import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { WhyUs } from './components/WhyUs';
import { SignatureDishes } from './components/SignatureDishes';
import { CourtyardExperience } from './components/CourtyardExperience';
import { CustomerReviews } from './components/CustomerReviews';
import { ReviewInsights } from './components/ReviewInsights';
import { MenuSection } from './components/MenuSection';
import { FoodGallery } from './components/FoodGallery';
import { OurStory } from './components/OurStory';
import { LocationContact } from './components/LocationContact';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { DirectionsModal } from './components/DirectionsModal';

export default function App() {
  const [directionsModalOpen, setDirectionsModalOpen] = useState(false);

  const handleOpenDirections = () => {
    setDirectionsModalOpen(true);
  };

  const handleCloseDirections = () => {
    setDirectionsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0b0c0e] text-[#e2dfd8] flex flex-col font-sans relative selection:bg-[#d96b27] selection:text-white">
      {/* Navigation */}
      <Navbar onOpenDirections={handleOpenDirections} />

      {/* Hero */}
      <Hero onOpenDirections={handleOpenDirections} />

      {/* Social Proof Strip */}
      <SocialProof />

      {/* Why Courtyard Grill */}
      <WhyUs />

      {/* Signature Dishes */}
      <SignatureDishes />

      {/* The Courtyard Experience */}
      <CourtyardExperience />

      {/* Customer Reviews */}
      <CustomerReviews />

      {/* Review Insights Tags */}
      <ReviewInsights />

      {/* Interactive Menu Section */}
      <MenuSection />

      {/* Food & Atmosphere Gallery */}
      <FoodGallery />

      {/* Brand Story */}
      <OurStory />

      {/* Location & Contact Section */}
      <LocationContact onOpenDirections={handleOpenDirections} />

      {/* Final Call To Action */}
      <FinalCTA onOpenDirections={handleOpenDirections} />

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Action Bar */}
      <MobileStickyBar onOpenDirections={handleOpenDirections} />

      {/* Directions Modal */}
      <DirectionsModal
        isOpen={directionsModalOpen}
        onClose={handleCloseDirections}
      />
    </div>
  );
}

