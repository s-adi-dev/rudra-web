import React from 'react';
import { Quote, Award, Briefcase, Building2 } from 'lucide-react';
import { ASSETS } from '../constants';
import founder from '../assets/founder.jpg';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';

const Founder: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Founder | Rudra Developers | Mohan Jha - MD & Founder"
        description="Meet Mohan Jha, founder and managing director of Rudra Developers, leading luxury real estate projects across Navi Mumbai, Kharghar, Upper Kharghar, Taloja, and Panvel with over 20 years of experience."
        image={ASSETS.founder}
      />
      <div className="w-full pt-20">
        {/* Header */}
        <div className="bg-brand-dark text-white py-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20 z-0"></div>
          <Reveal as="div" className="relative z-10" direction="up" distance={28} duration={800}>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Leadership</h1>
            <p className="text-brand-gold uppercase tracking-[0.2em] text-sm md:text-base">
              Leader & Guiding Light
            </p>
          </Reveal>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* CMD Desk Section */}
          <div className="flex flex-col gap-16 items-start">
            {/* Image Column */}
            <Reveal
              as="div"
              className="w-full relative"
              direction="left"
              distance={30}
              duration={900}
            >
              <div className="w-full">
                <div className="relative overflow-hidden rounded-sm shadow-2xl">
                  <img src={founder} alt="Mr. Mohan Jha" className="w-full block" />
                  <div className="bg-brand-cream/90 border-t border-brand-gold/20 p-6">
                    <h3 className="font-serif font-bold text-xl text-brand-dark">Mr. Mohan Jha</h3>
                    <p className="text-xs uppercase tracking-widest font-bold mt-1 text-brand-dark/70">
                      MD & FOUNDER
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Text Column */}
            <Reveal
              as="div"
              className="w-full space-y-8"
              direction="right"
              distance={30}
              duration={900}
              delay={200}
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="h-[1px] w-12 bg-brand-gold"></div>
                <span className="text-brand-gold uppercase tracking-widest text-sm font-bold">
                  Founder&apos;s Vision
                </span>
              </div>

              <div className="relative">
                <Quote className="absolute -top-6 -left-4 text-brand-gold/20 h-16 w-16" />
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark leading-tight pl-2 relative z-10 italic">
                  &quot;We are sharpening our strategy to be one of the most valuable, most
                  innovative and most admired real estate developers in Navi Mumbai.&quot;
                </h2>
              </div>

              <div className="prose prose-lg text-gray-600 leading-relaxed space-y-6 text-justify">
                <p className="first-letter:text-5xl first-letter:font-serif first-letter:text-brand-gold first-letter:float-left first-letter:mr-3 first-letter:mt-[-8px]">
                  With over 2 decades of experience in the real estate industry,{' '}
                  <strong>Mohan Jha</strong> brings on board his unique vision, management practices
                  and global approach to the function, expansion, diversification and management of
                  the organization.
                </p>
                <p>
                  As an integral part of the key management, he manages a portfolio spanning across
                  residential and commercial projects. With passion for design, he gets involved in
                  every project and envisions it as if he were to personally use it. His leadership
                  style fosters a culture of excellence and innovation, ensuring that Rudra
                  Developers remains at the forefront of the industry.
                </p>
              </div>

              <div className="pt-8 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8">
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 bg-brand-dark text-white rounded-full flex items-center justify-center">
                    <span className="font-serif text-2xl font-bold">M</span>
                  </div>
                  <div className="font-serif text-2xl text-brand-dark font-bold">Mr. Mohan Jha</div>
                </div>
                <a
                  href="https://mohanjha.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-gold hover:text-brand-dark transition-colors font-bold uppercase tracking-widest text-sm border-b-2 border-brand-gold pb-1"
                >
                  Visit mohanjha.com
                </a>
              </div>
            </Reveal>
          </div>

          {/* Stats / Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 border-t border-gray-100 pt-16">
            <Reveal
              as="div"
              className="p-8 bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group border border-transparent hover:border-brand-gold/20"
              direction="up"
              distance={18}
              duration={600}
              delay={300}
            >
              <div>
                <Building2 className="h-10 w-10 text-brand-gold mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-serif font-bold text-brand-dark mb-3">
                  Global Approach
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Implementing world-class management practices to drive expansion and
                  diversification.
                </p>
              </div>
            </Reveal>
            <Reveal
              as="div"
              className="p-8 bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group border border-transparent hover:border-brand-gold/20"
              direction="up"
              distance={18}
              duration={600}
              delay={400}
            >
              <div>
                <Award className="h-10 w-10 text-brand-gold mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-serif font-bold text-brand-dark mb-3">
                  Passion for Design
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Personally involved in every project, ensuring aesthetic excellence and functional
                  utility.
                </p>
              </div>
            </Reveal>
            <Reveal
              as="div"
              className="p-8 bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group border border-transparent hover:border-brand-gold/20"
              direction="up"
              distance={18}
              duration={600}
              delay={500}
            >
              <div>
                <Briefcase className="h-10 w-10 text-brand-gold mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-serif font-bold text-brand-dark mb-3">
                  2 Decades of Trust
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Leveraging over 20 years of industry experience to build value and admiration.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
};

export default Founder;
