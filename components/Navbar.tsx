import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, LOGO_URL } from '../constants';
import logoPng from '../assets/Rudra_Logo_Final.png';
import Reveal from './Reveal';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className="fixed w-full z-50 bg-white shadow-sm py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Reveal
            as="div"
            className="flex items-center group"
            direction="down"
            distance={8}
            duration={500}
          >
            <Link to="/">
              <img
                src={logoPng}
                alt="Rudra Developers"
                className="h-[125px] md:h-[125px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </Reveal>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium tracking-wide uppercase hover:text-brand-gold transition-colors ${
                  location.pathname === link.path ? 'text-brand-gold' : 'text-gray-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:+919321028412"
              className="flex items-center space-x-2 border border-brand-gold px-4 py-2 rounded-none text-brand-gold font-bold hover:bg-brand-gold hover:text-brand-dark transition-colors uppercase text-xs tracking-widest"
            >
              <Phone className="h-3 w-3" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-800 hover:text-brand-gold focus:outline-none"
          >
            {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-dark border-t border-gray-800 absolute w-full">
          <div className="px-4 pt-2 pb-8 space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-3 py-4 text-base font-medium border-b border-gray-800 ${
                  location.pathname === link.path ? 'text-brand-gold' : 'text-gray-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4">
              <a
                href="tel:+919321028412"
                className="block w-full text-center bg-brand-gold px-4 py-3 rounded-none text-brand-dark font-bold uppercase tracking-widest"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
