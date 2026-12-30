import React from 'react';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../constants/featureFlags';

const DesktopStickySidebar: React.FC = () => {
  return (
    <div className="hidden md:flex flex-col fixed right-0 top-1/2 transform -translate-y-1/2 z-40 shadow-[0_4px_12px_rgba(0,0,0,0.15)] rounded-l-xl overflow-hidden bg-white">
      {/* Call Now */}
      <a
        href={`tel:${CONTACT_INFO.PHONE}`}
        className="group relative flex flex-col items-center justify-center w-16 h-16 bg-white hover:bg-gray-50 text-brand-dark border-b border-gray-100 transition-colors"
      >
        <Phone className="h-6 w-6 mb-1" />
        <span className="text-[10px] font-bold uppercase tracking-wider">Call</span>

        {/* Tooltip */}
        <div className="absolute right-full mr-2 bg-brand-dark text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
          {CONTACT_INFO.PHONE}
        </div>
      </a>

      {/* Enquire - Mailto */}
      <a
        href="mailto:sales@rudradevelopers.co?subject=Enquiry from Website"
        className="group relative flex flex-col items-center justify-center w-16 h-16 bg-brand-dark hover:bg-black text-brand-gold border-b border-gray-800 transition-colors"
      >
        <Mail className="h-6 w-6 mb-1" />
        <span className="text-[10px] font-bold uppercase tracking-wider">Enq</span>

        {/* Tooltip */}
        <div className="absolute right-full mr-2 bg-brand-gold text-brand-dark text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg font-bold">
          Enquire Now
        </div>
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${CONTACT_INFO.PHONE.replace(/[^0-9]/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex flex-col items-center justify-center w-16 h-16 bg-white hover:bg-gray-50 text-[#25D366] transition-colors"
      >
        <MessageCircle className="h-6 w-6 mb-1" />
        <span className="text-[10px] font-bold uppercase tracking-wider">Chat</span>

        {/* Tooltip */}
        <div className="absolute right-full mr-2 bg-[#25D366] text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
          WhatsApp Us
        </div>
      </a>
    </div>
  );
};

export default DesktopStickySidebar;
