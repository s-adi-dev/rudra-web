import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoPng from '../assets/Rudra_Logo_Final.png';
import Reveal from './Reveal';
import { CONTACT_INFO } from '../constants/featureFlags';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-gold text-brand-dark pt-16 pb-8 border-t border-brand-dark/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal
          as="div"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          direction="up"
          distance={18}
          duration={700}
        >
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="block">
              <img
                src={logoPng}
                alt="Rudra Developers"
                className="h-[125px] w-auto object-contain"
              />
            </Link>
            <p className="text-brand-dark/80 text-sm leading-relaxed">
              Constructing dreams into reality. Rudra Developers is committed to delivering quality
              homes and commercial spaces that stand the test of time.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/share/1Rc6vrs6iB/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-dark/80 hover:text-white transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/rudradevelopers.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-dark/80 hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-brand-dark/80 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-brand-dark/80 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-brand-dark font-serif text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm text-brand-dark/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/founder" className="hover:text-white transition-colors">
                  Founder's Desk
                </Link>
              </li>
              <li>
                <a
                  href="https://mohanjha.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Mohan Jha (Founder)
                </a>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-brand-dark font-serif text-lg mb-6">Our Presence</h3>
            <ul className="space-y-3 text-sm text-brand-dark/80">
              <li className="hover:text-brand-dark transition-colors">Taloja, Navi Mumbai</li>
              <li className="hover:text-brand-dark transition-colors">Kharghar, Navi Mumbai</li>
              <li className="hover:text-brand-dark transition-colors">
                Upper Kharghar, Navi Mumbai
              </li>
              <li className="hover:text-brand-dark transition-colors">Panvel, Navi Mumbai</li>
              <li className="hover:text-brand-dark transition-colors">Ulwe, Navi Mumbai</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-brand-dark font-serif text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-brand-dark/80">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-brand-dark shrink-0" />
                <div className="space-y-1">
                  <a
                    href={CONTACT_INFO.OFFICE_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-dark hover:text-white transition-colors font-medium"
                  >
                    {CONTACT_INFO.OFFICE_NAME}, {CONTACT_INFO.OFFICE_LINE_1},
                    <br />
                    {CONTACT_INFO.OFFICE_LINE_2}
                  </a>
                  <p className="text-xs text-brand-dark/70">
                    Drop by for a site visit or consultation.
                  </p>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-brand-dark shrink-0" />
                <div className="space-y-1">
                  <a
                    href="tel:+919321028412"
                    className="text-brand-dark hover:text-white transition-colors font-medium"
                  >
                    +91 9321028412
                  </a>
                  <a
                    href="tel:+919321028412"
                    className="block text-brand-dark hover:text-white transition-colors font-medium"
                  >
                    +91 9324735866
                  </a>
                  <p className="text-xs text-brand-dark/70">
                    Call us today for a free consultation.
                  </p>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-brand-dark shrink-0" />
                <div className="space-y-1">
                  <a
                    href="mailto:info@rudradevelopers.co"
                    className="text-brand-dark hover:text-white transition-colors font-medium"
                  >
                    info@rudradevelopers.co
                  </a>
                  <a
                    href="mailto:sales@rudradevelopers.co"
                    className="block text-brand-dark hover:text-white transition-colors font-medium"
                  >
                    sales@rudradevelopers.co
                  </a>
                  <p className="text-xs text-brand-dark/70">
                    Email us to start your project conversation.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </Reveal>

        <div className="border-t border-brand-dark/20 mt-12 pt-8 text-center text-xs text-brand-dark/70">
          <p>&copy; {new Date().getFullYear()} Rudra Developers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
