import React from 'react';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../constants/featureFlags';

const MobileStickyBar: React.FC = () => {
  // Always visible on mobile
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] flex h-16 transition-transform duration-300 ease-in-out translate-y-0">
      {/* Call Now */}
      <a
        href={`tel:${CONTACT_INFO.PHONE}`}
        className="flex-1 flex flex-col items-center justify-center border-r border-gray-100 bg-white text-brand-dark hover:bg-gray-50 transition-colors"
      >
        <Phone className="h-5 w-5 mb-1" />
        <span className="text-[10px] font-bold uppercase tracking-widest">Call Now</span>
      </a>

      {/* Enquire Now - Mailto */}
      <a
        href="mailto:sales@rudradevelopers.co?subject=Enquiry from Website"
        className="flex-1 flex flex-col items-center justify-center bg-brand-dark text-brand-gold hover:bg-black transition-colors"
      >
        <Mail className="h-5 w-5 mb-1" />
        <span className="text-[10px] font-bold uppercase tracking-widest">Enquire</span>
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${CONTACT_INFO.PHONE.replace(/[^0-9]/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center bg-white text-[#25D366] hover:bg-gray-50 transition-colors"
      >
        <MessageCircle className="h-5 w-5 mb-1" />
        <span className="text-[10px] font-bold uppercase tracking-widest">WhatsApp</span>
      </a>
    </div>
  );
};

export default MobileStickyBar;
