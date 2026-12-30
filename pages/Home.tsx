import React, { useState, useEffect } from 'react';
import { PROJECTS, ASSETS } from '../constants';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import PageMeta from '../components/PageMeta';
import {
  ArrowRight,
  Trophy,
  Users,
  Building,
  Timer,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getRenderableImageUrls, toRenderableImageUrl } from '../utils/imageUrl';

const Home: React.FC = () => {
  // Hero Carousel State
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  // Projects Carousel State
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  // Auto-scroll Hero Carousel
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % ASSETS.hero.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  // Responsive Items Per Page
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Hero Controls
  const nextHero = () => {
    setCurrentHeroIndex((prev) => (prev + 1) % ASSETS.hero.length);
  };
  const prevHero = () => {
    setCurrentHeroIndex((prev) => (prev - 1 + ASSETS.hero.length) % ASSETS.hero.length);
  };

  // Project Carousel Controls
  const nextProjectSlide = () => {
    const maxIndex = PROJECTS.length - itemsPerPage;
    setCurrentProjectIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevProjectSlide = () => {
    const maxIndex = PROJECTS.length - itemsPerPage;
    setCurrentProjectIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const normalizedHeroImages = ASSETS.hero.map((imageUrl) => getRenderableImageUrls(imageUrl)[0]);

  const handleHeroImageError = (event: React.SyntheticEvent) => {
    const target = event.currentTarget as unknown as EventTarget & {
      dataset: Record<string, string | undefined>;
      src: string;
    };

    const rawSourceUrl = target.dataset.sourceUrl || '';
    const candidates = getRenderableImageUrls(rawSourceUrl);
    const currentIndex = Number(target.dataset.fallbackIndex || '0');

    if (currentIndex < candidates.length - 1) {
      const nextIndex = currentIndex + 1;
      target.dataset.fallbackIndex = String(nextIndex);
      target.src = candidates[nextIndex];
      return;
    }

    target.src = ASSETS.about_preview;
  };

  return (
    <>
      <PageMeta
        title="Rudra Developers | Luxury Residential & Commercial Projects in Navi Mumbai, Kharghar, Upper Kharghar, Taloja & Panvel"
        description="Rudra Developers delivers premium residential and commercial real estate across Navi Mumbai, including Taloja, Kharghar, Upper Kharghar, and Panvel."
        image={toRenderableImageUrl(ASSETS.hero[0])}
      />
      <div className="w-full">
        {/* Hero Section with Carousel */}
        <section className="relative h-screen overflow-hidden group">
          {normalizedHeroImages.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentHeroIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={img}
                data-source-url={ASSETS.hero[index]}
                data-fallback-index="0"
                alt={`Luxury Real Estate ${index + 1}`}
                onError={handleHeroImageError}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-brand-dark/50 mix-blend-multiply"></div>
            </div>
          ))}

          {/* Carousel Controls */}
          <button
            onClick={prevHero}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-transparent border border-white/30 text-white p-3 hover:bg-white hover:text-brand-dark transition-all duration-300 z-20 opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextHero}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-transparent border border-white/30 text-white p-3 hover:bg-white hover:text-brand-dark transition-all duration-300 z-20 opacity-0 group-hover:opacity-100"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Hero Content */}
          <Reveal
            as="div"
            className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center text-white z-10"
            direction="up"
            distance={26}
            duration={900}
            delay={100}
          >
            <span className="text-brand-gold tracking-[0.3em] uppercase font-bold text-sm mb-4">
              Welcome to Rudra Developers
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6 max-w-4xl">
              Building Dreams <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">
                Into Reality
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-10 font-light">
              Experience the pinnacle of urban living with Rudra Developers. We create premium
              residential and commercial landmarks in Taloja, Kharghar, Panvel, and across Navi
              Mumbai.
            </p>
            <div className="flex space-x-4">
              <Link
                to="/projects"
                className="bg-brand-gold text-brand-dark px-8 py-3 rounded-none font-bold hover:bg-white transition-colors tracking-wider uppercase text-sm"
              >
                View Projects
              </Link>
              <Link
                to="/contact"
                className="border border-white text-white px-8 py-3 rounded-none font-bold hover:bg-white hover:text-brand-dark transition-colors tracking-wider uppercase text-sm"
              >
                Contact Us
              </Link>
            </div>
          </Reveal>

          {/* Carousel Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
            {ASSETS.hero.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentHeroIndex(idx)}
                className={`h-1 w-8 transition-all duration-300 ${
                  idx === currentHeroIndex ? 'bg-brand-gold w-12' : 'bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </section>

        {/* Statistics Section */}
        <section className="bg-brand-dark py-16 text-white border-b border-brand-gold/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <Reveal
                as="div"
                className="space-y-2"
                direction="up"
                distance={12}
                duration={600}
                delay={80}
              >
                <Trophy className="h-8 w-8 text-brand-gold mx-auto mb-4" />
                <h4 className="text-4xl font-serif font-bold">15+</h4>
                <p className="text-gray-400 text-sm uppercase tracking-widest">
                  Years of Excellence
                </p>
              </Reveal>
              <Reveal
                as="div"
                className="space-y-2"
                direction="up"
                distance={12}
                duration={600}
                delay={160}
              >
                <Building className="h-8 w-8 text-brand-gold mx-auto mb-4" />
                <h4 className="text-4xl font-serif font-bold">2.5 Mn</h4>
                <p className="text-gray-400 text-sm uppercase tracking-widest">Sq. Ft. Delivered</p>
              </Reveal>
              <Reveal
                as="div"
                className="space-y-2"
                direction="up"
                distance={12}
                duration={600}
                delay={240}
              >
                <Users className="h-8 w-8 text-brand-gold mx-auto mb-4" />
                <h4 className="text-4xl font-serif font-bold">5,000+</h4>
                <p className="text-gray-400 text-sm uppercase tracking-widest">Happy Customers</p>
              </Reveal>
              <Reveal
                as="div"
                className="space-y-2"
                direction="up"
                distance={12}
                duration={600}
                delay={320}
              >
                <Timer className="h-8 w-8 text-brand-gold mx-auto mb-4" />
                <h4 className="text-4xl font-serif font-bold">20+</h4>
                <p className="text-gray-400 text-sm uppercase tracking-widest">
                  Projects Completed
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Featured Projects Carousel */}
        <section className="py-24 bg-brand-cream overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <span className="text-brand-gold font-bold tracking-widest text-sm uppercase">
                  Our Portfolio
                </span>
                <h2 className="text-4xl font-serif font-bold text-brand-dark mt-2">
                  Signature Projects
                </h2>
              </div>

              {/* Desktop Controls */}
              <div className="hidden md:flex items-center space-x-4">
                <button
                  onClick={prevProjectSlide}
                  className="p-2 border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white transition-colors rounded-none"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextProjectSlide}
                  className="p-2 border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white transition-colors rounded-none"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <Link
                  to="/projects"
                  className="ml-6 flex items-center text-brand-dark font-bold hover:text-brand-gold transition-colors"
                >
                  View All <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentProjectIndex * (100 / itemsPerPage)}%)` }}
              >
                {PROJECTS.map((project) => (
                  <div
                    key={project.id}
                    className="flex-shrink-0 px-4"
                    style={{ width: `${100 / itemsPerPage}%` }}
                  >
                    <ProjectCard project={project} />
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Controls */}
            <div className="mt-8 flex justify-center items-center space-x-6 md:hidden">
              <button
                onClick={prevProjectSlide}
                className="p-3 bg-white shadow-md text-brand-dark rounded-full hover:text-brand-gold"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <Link
                to="/projects"
                className="text-sm font-bold text-brand-dark uppercase tracking-wider"
              >
                View All
              </Link>
              <button
                onClick={nextProjectSlide}
                className="p-3 bg-white shadow-md text-brand-dark rounded-full hover:text-brand-gold"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        </section>

        {/* About Section Preview */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-gold/20 -z-10"></div>
                <img
                  src={ASSETS.about_preview}
                  alt="Rudra Building"
                  className="rounded-sm shadow-xl w-full"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-brand-dark -z-10"></div>
              </div>
              <div className="space-y-6">
                <span className="text-brand-gold font-bold tracking-widest text-sm uppercase">
                  About Rudra Developers
                </span>
                <h2 className="text-4xl font-serif font-bold text-brand-dark">
                  Commitment to Quality
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Rudra Developers is more than just a real estate company; it is a promise of
                  quality, integrity, and innovation. We have been transforming the landscape of
                  Navi Mumbai with our iconic residential and commercial projects.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Our philosophy centers on customer satisfaction and timely delivery. We believe in
                  creating spaces that are not just structures, but sanctuaries where life thrives.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/about"
                    className="inline-block text-center bg-brand-dark text-white px-8 py-3 rounded-none font-bold hover:bg-brand-gold hover:text-brand-dark transition-colors uppercase text-sm tracking-wide"
                  >
                    Our Story
                  </Link>
                  <Link
                    to="/founder"
                    className="inline-block text-center border border-brand-dark text-brand-dark px-8 py-3 rounded-none font-bold hover:bg-brand-dark hover:text-white transition-colors uppercase text-sm tracking-wide"
                  >
                    Meet the Founder
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
