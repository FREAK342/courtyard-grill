import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, MapPin, Phone, MessageSquare } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

interface NavbarProps {
  onOpenDirections: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDirections }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Our Story', href: '#story' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md py-3 border-b border-white/10 shadow-2xl'
          : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 text-left group"
          >
            <div>
              <span className="block font-serif text-2xl sm:text-3xl font-bold tracking-widest text-[#E4E3E0]">
                COURTYARD <span className="ember-text">GRILL</span>
              </span>
              <span className="block text-[10px] tracking-[0.3em] text-[#E4E3E0]/60 uppercase font-sans">
                {RESTAURANT_CONFIG.location}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#E4E3E0]/70 hover:text-[#F27D26] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right side CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={onOpenDirections}
              className="inline-flex items-center justify-center px-5 py-2 text-[10px] uppercase tracking-widest font-semibold text-[#E4E3E0] hover:text-black hover:bg-[#E4E3E0] transition-colors rounded-lg border border-white/10 cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 mr-2 text-[#F27D26]" />
              GET DIRECTIONS
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={onOpenDirections}
              className="px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase ember-bg text-black rounded-lg"
            >
              MAP
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#E4E3E0] hover:text-[#F27D26] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#151515] border-b border-white/10 px-6 py-6 space-y-4 shadow-2xl animate-fadeIn">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest font-semibold text-[#E4E3E0]/90 hover:text-[#F27D26] py-2 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDirections();
              }}
              className="w-full flex items-center justify-center px-5 py-3 text-xs font-bold tracking-widest uppercase ember-bg text-black rounded-lg"
            >
              <MapPin className="w-4 h-4 mr-2" />
              GET DIRECTIONS
            </button>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={`tel:${RESTAURANT_CONFIG.phone}`}
                className="flex items-center justify-center py-2.5 text-xs tracking-wider uppercase bg-[#0A0A0A] border border-white/10 text-[#E4E3E0] rounded-lg"
              >
                <Phone className="w-3.5 h-3.5 mr-1.5 text-[#F27D26]" />
                Call Now
              </a>
              <a
                href={`https://wa.me/${RESTAURANT_CONFIG.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center py-2.5 text-xs tracking-wider uppercase bg-[#0A0A0A] border border-white/10 text-[#E4E3E0] rounded-lg"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-emerald-500" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
