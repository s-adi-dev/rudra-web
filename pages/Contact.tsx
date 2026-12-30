import React from 'react';
import { MapPin, Phone, Mail, Clock, Globe } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { CONTACT_INFO } from '../constants/featureFlags';

const OFFICE_NAME = CONTACT_INFO.OFFICE_NAME;
const OFFICE_ADDRESS_LINE_1 = CONTACT_INFO.OFFICE_LINE_1;
const OFFICE_ADDRESS_LINE_2 = CONTACT_INFO.OFFICE_LINE_2;
const OFFICE_MAP_URL = CONTACT_INFO.OFFICE_MAP_URL;
const OFFICE_MAP_QUERY = CONTACT_INFO.OFFICE_MAP_QUERY;
const OFFICE_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(OFFICE_MAP_QUERY)}&z=17&output=embed`;

const Contact: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Contact Rudra Developers | Office in Taloja, Kharghar, Upper Kharghar & Panvel"
        description="Contact Rudra Developers for enquiries on luxury residential and commercial projects across Navi Mumbai, including Taloja, Kharghar, Upper Kharghar, and Panvel."
      />
      <div className="w-full pt-20">
        <div className="bg-brand-dark text-white py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contact Us</h1>
          <p className="text-brand-gold uppercase tracking-widest text-sm">
            We&apos;d love to hear from you
          </p>
        </div>

        {/* Interactive Map */}
        <div className="relative z-10 w-full h-[400px] md:h-[500px] bg-brand-cream/80 border-b border-brand-gold/20 overflow-hidden">
          <iframe
            title={`${OFFICE_NAME} location map`}
            src={OFFICE_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
          />
          <div className="absolute left-4 bottom-4 bg-white/95 backdrop-blur-sm border border-brand-gold/30 shadow-md p-3 max-w-xs">
            <p className="text-sm font-semibold text-brand-dark">{OFFICE_NAME}</p>
            <p className="text-xs text-gray-700">{OFFICE_ADDRESS_LINE_1}</p>
            <p className="text-xs text-gray-700">{OFFICE_ADDRESS_LINE_2}</p>
            <a
              href={OFFICE_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs font-medium text-blue-700 underline"
            >
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-serif font-bold text-brand-dark mb-6">Get In Touch</h2>
                <p className="text-gray-600 leading-relaxed">
                  Whether you are looking for a new home, commercial space, or have a query about
                  our existing projects, our team is here to assist you. Visit our corporate office
                  or reach out via phone or email.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-brand-gold/10 p-3 rounded-sm shrink-0">
                      <MapPin className="h-6 w-6 text-brand-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark">Corporate Office</h4>
                      <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                        {CONTACT_INFO.OFFICE_NAME},<br />
                        {CONTACT_INFO.OFFICE_LINE_1},<br />
                        {CONTACT_INFO.OFFICE_LINE_2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-brand-gold/10 p-3 rounded-sm shrink-0">
                      <Globe className="h-6 w-6 text-brand-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark">Site Office</h4>
                      <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                        {CONTACT_INFO.OFFICE_NAME},<br />
                        {CONTACT_INFO.OFFICE_LINE_1},<br />
                        {CONTACT_INFO.OFFICE_LINE_2}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-brand-gold/10 p-3 rounded-sm shrink-0">
                      <Phone className="h-6 w-6 text-brand-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark">Phone</h4>
                      <a href="tel:+919321028412" className="text-gray-600 text-sm mt-1 block">
                        +91 9321028412
                      </a>
                      <a href="tel:+919321028412" className="text-gray-500 text-sm mt-2 block">
                        +91 9324735866
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-brand-gold/10 p-3 rounded-sm shrink-0">
                      <Mail className="h-6 w-6 text-brand-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark">Email</h4>
                      <a
                        href="mailto:info@rudradevelopers.co"
                        className="text-gray-600 text-sm mt-1 block"
                      >
                        info@rudradevelopers.co
                      </a>
                      <a
                        href="mailto:sales@rudradevelopers.co"
                        className="text-gray-600 text-sm block"
                      >
                        sales@rudradevelopers.co
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-6 border-l-4 border-brand-gold">
                <h4 className="font-bold text-brand-dark flex items-center mb-2">
                  <Clock className="h-5 w-5 mr-2 text-brand-gold" /> Office Hours
                </h4>
                <p className="text-gray-600 text-sm">
                  Monday - Sunday: 9:30 AM - 7:30 PM (No days off)
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="bg-brand-cream/90 p-8 shadow-lg border border-gray-100 rounded-sm">
              <h3 className="text-2xl font-serif font-bold text-brand-dark mb-6">Enquiry Form</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold bg-gray-50 transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold bg-gray-50 transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold bg-gray-50 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold bg-gray-50 transition-colors"
                    placeholder="+91"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Interested Project
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold bg-gray-50 transition-colors">
                    <option>Select a project</option>
                    <option>Rudra Heights</option>
                    <option>Rudra Enclave</option>
                    <option>Rudra Palace</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold bg-gray-50 transition-colors"
                    placeholder="I am interested in..."
                  ></textarea>
                </div>

                <button
                  type="button"
                  className="w-full bg-brand-dark text-white font-bold py-4 rounded-sm hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 uppercase tracking-widest text-sm"
                >
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
