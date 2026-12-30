import React, { useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants/featureFlags';

const MaintenanceModal: React.FC = () => {
  useEffect(() => {
    // Prevent scrolling when modal is active
    document.body.style.overflow = 'hidden';

    // Prevent keyboard shortcuts to close modal
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Prevent any clicks on the overlay from interacting with elements behind it
  const handleOverlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/95"
      onClick={handleOverlayClick}
    >
      {/* Modal Container */}
      <div className="w-full max-w-md mx-4 rounded-xl bg-white shadow-2xl overflow-hidden">
        {/* Header with gradient background */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-8 flex flex-col items-center gap-4">
          <div className="bg-white rounded-full p-3">
            <AlertCircle className="w-10 h-10 text-orange-500" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white text-center">
            Under Maintenance
          </h1>
        </div>

        {/* Content */}
        <div className="px-6 py-8">
          <div className="space-y-4">
            <p className="text-gray-700 text-base md:text-lg text-center">
              We're currently working hard to bring you an even better experience.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-gray-800 font-semibold text-center">
                🎉 Stay tuned for future updates!
              </p>
            </div>

            <p className="text-gray-600 text-sm md:text-base text-center">
              Thank you for your patience. We'll be back online shortly.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-6 border-t border-gray-200">
          <p className="text-center text-gray-500 text-sm">
            Questions? Call us at{' '}
            <a
              href={`tel:${CONTACT_INFO.PHONE.replace(/\s/g, '')}`}
              className="font-semibold text-brand-gold hover:underline"
            >
              {CONTACT_INFO.PHONE}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceModal;
