import React from 'react';
import { Target, Eye, Award } from 'lucide-react';
import Reveal from '../components/Reveal';
import PageMeta from '../components/PageMeta';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <>
      <PageMeta
        title="About Rudra Developers | Navi Mumbai, Kharghar, Upper Kharghar, Taloja & Panvel Real Estate Developer"
        description="Learn about Rudra Developers' legacy, vision, and values as a leading real estate developer across Navi Mumbai, Kharghar, Upper Kharghar, Taloja, and Panvel, specializing in luxury residential and commercial projects."
      />
      <div className="w-full pt-20">
        <div className="bg-brand-dark text-white py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About Us</h1>
          <p className="text-brand-gold uppercase tracking-widest text-sm">
            Commitment . Quality . Integrity
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Intro */}
          <Reveal
            as="div"
            className="max-w-3xl mx-auto text-center mb-20"
            direction="up"
            distance={18}
            duration={700}
          >
            <h2 className="text-3xl font-serif font-bold text-brand-dark mb-6">Our Legacy</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Rudra Developers has been a cornerstone in Navi Mumbai, Kharghar, Upper Kharghar,
              Taloja, and Panvel real estate development. Specializing in both residential and
              commercial projects, we have established a strong presence across these thriving
              neighborhoods. Founded with a single-minded focus on providing quality housing, we
              have grown to become one of the most respected names in the industry.
            </p>
          </Reveal>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <Reveal
              as="div"
              className="bg-gray-50 p-8 text-center rounded-sm hover:-translate-y-2 transition-transform duration-300"
              direction="up"
              distance={14}
              duration={600}
            >
              <div className="bg-brand-dark w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="text-brand-gold h-8 w-8" />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-dark mb-4">Our Vision</h3>
              <p className="text-gray-600 text-sm">
                To be the preferred choice for customers seeking quality homes and commercial spaces
                in Taloja, Kharghar, and Panvel, setting benchmarks in design.
              </p>
            </Reveal>
            <Reveal
              as="div"
              className="bg-gray-50 p-8 text-center rounded-sm hover:-translate-y-2 transition-transform duration-300"
              direction="up"
              distance={14}
              duration={600}
              delay={80}
            >
              <div className="bg-brand-dark w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="text-brand-gold h-8 w-8" />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-dark mb-4">Our Mission</h3>
              <p className="text-gray-600 text-sm">
                To create landmarks that offer superior value to our customers, while adhering to
                ethical business practices and timely delivery across Navi Mumbai.
              </p>
            </Reveal>
            <Reveal
              as="div"
              className="bg-gray-50 p-8 text-center rounded-sm hover:-translate-y-2 transition-transform duration-300"
              direction="up"
              distance={14}
              duration={600}
              delay={160}
            >
              <div className="bg-brand-dark w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="text-brand-gold h-8 w-8" />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-dark mb-4">Values</h3>
              <p className="text-gray-600 text-sm">
                We believe in Transparency, Customer Centricity, and Uncompromised Quality in every
                residential and commercial project we construct.
              </p>
            </Reveal>
          </div>

          {/* Founder Link */}
          <div className="bg-brand-gold/10 rounded-sm p-8 md:p-12 text-center">
            <h3 className="text-2xl font-serif font-bold text-brand-dark mb-4">Leadership</h3>
            <p className="text-gray-700 max-w-2xl mx-auto mb-8">
              Our success is driven by the vision of our founder and MD, Mr. Mohan Jha. His guidance
              has been instrumental in shaping our philosophy.
            </p>
            <Link
              to="/founder"
              className="inline-block bg-brand-dark text-white px-8 py-3 rounded-none font-bold hover:bg-brand-gold hover:text-brand-dark transition-colors uppercase text-sm tracking-wide"
            >
              View Founder&apos;s Profile
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
