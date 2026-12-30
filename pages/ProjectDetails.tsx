import { useState, useEffect, type SyntheticEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROJECTS, ASSETS } from '../constants';
import PageMeta from '../components/PageMeta';
import { getRenderableImageUrls, toRenderableImageUrl } from '../utils/imageUrl';
import {
  MapPin,
  Check,
  ArrowLeft,
  Phone,
  Calendar,
  Home as HomeIcon,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';

const ProjectDetails = () => {
  const { id } = useParams();
  const project = PROJECTS.find((p) => p.id === id);

  const [isCarouselOpen, setIsCarouselOpen] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const galleryImages =
    project && project.images && project.images.length > 0
      ? project.images
      : project
        ? [project.image]
        : [];
  const normalizedGalleryImages = galleryImages.map(
    (imageUrl) => getRenderableImageUrls(imageUrl)[0]
  );

  const prevCarouselImage = () => {
    if (normalizedGalleryImages.length === 0) {
      return;
    }
    setCarouselIndex((prev) => (prev === 0 ? normalizedGalleryImages.length - 1 : prev - 1));
  };

  const nextCarouselImage = () => {
    if (normalizedGalleryImages.length === 0) {
      return;
    }
    setCarouselIndex((prev) => (prev === normalizedGalleryImages.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!isCarouselOpen || !project || normalizedGalleryImages.length === 0) {
      return;
    }

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsCarouselOpen(false);
      }
      if (event.key === 'ArrowLeft') {
        prevCarouselImage();
      }
      if (event.key === 'ArrowRight') {
        nextCarouselImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCarouselOpen, project, normalizedGalleryImages.length]);

  if (!project) {
    return (
      <>
        <PageMeta
          title="Project Not Found | Rudra Developers"
          description="The requested Rudra Developers project could not be found. Browse our luxury residential and commercial projects across Navi Mumbai, including Taloja, Kharghar, Upper Kharghar, and Panvel."
        />
        <div className="min-h-screen flex flex-col items-center justify-center pt-20">
          <h2 className="text-2xl font-serif font-bold text-brand-dark mb-4">Project Not Found</h2>
          <Link to="/projects" className="text-brand-gold hover:underline">
            Back to Projects
          </Link>
        </div>
      </>
    );
  }

  // Mock amenities for display purposes
  const amenities = [
    'Grand Entrance Lobby',
    '24/7 Security & CCTV',
    'Landscaped Gardens',
    "Children's Play Area",
    'High-Speed Elevators',
    'Fitness Centre / Gym',
    'Power Backup for Common Areas',
    'Intercom Facility',
  ];

  const handleImageError = (event: SyntheticEvent) => {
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

  const openCarousel = (index: number) => {
    setCarouselIndex(index);
    setIsCarouselOpen(true);
  };

  return (
    <>
      <PageMeta
        title={project.seoTitle || `${project.title} | Rudra Developers`}
        description={
          project.seoDescription ||
          `${project.description} Located in ${project.location}, this Rudra Developers project offers premium amenities, RERA compliance, and luxury living across Navi Mumbai, including Taloja, Kharghar, Upper Kharghar, and Panvel.`
        }
        image={toRenderableImageUrl(project.image) || ASSETS.hero[0]}
      />
      <div className="w-full pt-20">
        {/* Breadcrumb / Back */}
        <div className="bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link
              to="/projects"
              className="inline-flex items-center text-sm text-gray-500 hover:text-brand-gold transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Projects
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Thumbnail Gallery */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-serif font-bold text-brand-dark">Project Gallery</h3>
                <span className="bg-brand-gold text-brand-dark font-bold px-3 py-1 uppercase tracking-widest text-xs shadow-sm">
                  {project.status}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {normalizedGalleryImages.map((img, index) => (
                  <button
                    type="button"
                    key={index}
                    onClick={() => openCarousel(index)}
                    className="relative h-36 rounded-lg overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2"
                  >
                    <img
                      src={img}
                      data-source-url={galleryImages[index]}
                      data-fallback-index="0"
                      className="w-full h-full object-cover"
                      alt={
                        index === 0
                          ? project.imageAlt || project.title
                          : `${project.title} view ${index + 1}`
                      }
                      onError={handleImageError}
                    />
                    <span
                      className="absolute inset-0 bg-black/0 hover:bg-black/15 transition-colors"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-500">
                Tap any image to open the full-screen carousel.
              </p>
            </div>

            {/* Right: Info */}
            <div className="flex flex-col h-full">
              <div className="border-b border-gray-100 pb-6 mb-6">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-brand-gold font-bold tracking-widest text-sm uppercase block mb-1">
                      {project.type}
                    </span>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-2">
                      {project.title}
                    </h1>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Starting from</p>
                    <p className="text-2xl md:text-3xl font-bold text-brand-dark">
                      {project.priceStart}
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-gray-600 mt-2">
                  <MapPin className="h-5 w-5 mr-2 text-brand-gold" />
                  {project.location}
                </div>
              </div>

              <div className="space-y-8 flex-grow">
                <div>
                  <h3 className="text-xl font-serif font-bold text-brand-dark mb-3">Overview</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{project.description}</p>
                </div>

                {project.projectDetails && (
                  <div>
                    <h3 className="text-xl font-serif font-bold text-brand-dark mb-3">
                      Project Specifications
                    </h3>
                    <div className="grid grid-cols-2 gap-4 bg-gray-50 p-6 rounded-lg">
                      {project.projectDetails.reraNumber && (
                        <div>
                          <p className="text-sm text-gray-600 font-semibold mb-1">RERA Number</p>
                          <p className="text-brand-dark font-bold">
                            {project.projectDetails.reraNumber}
                          </p>
                        </div>
                      )}
                      {project.projectDetails.plotArea && (
                        <div>
                          <p className="text-sm text-gray-600 font-semibold mb-1">Plot Area</p>
                          <p className="text-brand-dark font-bold">
                            {project.projectDetails.plotArea}
                          </p>
                        </div>
                      )}
                      {project.projectDetails.elevation && (
                        <div>
                          <p className="text-sm text-gray-600 font-semibold mb-1">Elevation</p>
                          <p className="text-brand-dark font-bold">
                            {project.projectDetails.elevation}
                          </p>
                        </div>
                      )}
                      {project.projectDetails.stageOfConstruction && (
                        <div>
                          <p className="text-sm text-gray-600 font-semibold mb-1">
                            Stage of Construction
                          </p>
                          <p className="text-brand-dark font-bold">
                            {project.projectDetails.stageOfConstruction}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {project.bhk && (
                  <div>
                    <h3 className="text-xl font-serif font-bold text-brand-dark mb-3">
                      Configurations & Pricing
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {project.bhk.map((conf) => (
                        <div
                          key={conf}
                          className="border border-gray-200 bg-gradient-to-br from-gray-50 to-white px-6 py-4 rounded-lg"
                        >
                          <div className="flex items-center mb-2">
                            <HomeIcon className="h-4 w-4 mr-2 text-brand-gold" />
                            <span className="text-gray-700 font-bold">{conf}</span>
                          </div>
                          {project.bhkPricing && project.bhkPricing[conf] && (
                            <p className="text-2xl font-bold text-brand-gold">
                              {project.bhkPricing[conf]}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-serif font-bold text-brand-dark mb-4">
                    Project Highlights
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {amenities.map((item, idx) => (
                      <div key={idx} className="flex items-center text-gray-600 text-sm">
                        <Check className="h-4 w-4 mr-2 text-green-600" /> {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="mt-8 pt-8 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  to="/contact"
                  className="flex items-center justify-center bg-brand-dark text-white px-8 py-4 rounded-none font-bold hover:bg-brand-gold hover:text-brand-dark transition-all uppercase tracking-widest text-sm"
                >
                  Book Site Visit <Calendar className="ml-2 h-4 w-4" />
                </Link>
                <a
                  href="tel:+912227839999"
                  className="flex items-center justify-center border-2 border-brand-dark text-brand-dark px-8 py-4 rounded-none font-bold hover:bg-brand-dark hover:text-white transition-all uppercase tracking-widest text-sm"
                >
                  Call Sales <Phone className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {isCarouselOpen && (
          <div className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4">
            <button
              type="button"
              aria-label="Close gallery"
              onClick={() => setIsCarouselOpen(false)}
              className="absolute top-4 right-4 text-white hover:text-brand-gold transition-colors"
            >
              <X className="h-8 w-8" />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={prevCarouselImage}
              className="absolute left-4 md:left-8 text-white hover:text-brand-gold transition-colors"
            >
              <ChevronLeft className="h-10 w-10" />
            </button>

            <img
              src={normalizedGalleryImages[carouselIndex]}
              data-source-url={galleryImages[carouselIndex]}
              data-fallback-index="0"
              alt={
                carouselIndex === 0
                  ? project.imageAlt || project.title
                  : `${project.title} view ${carouselIndex + 1}`
              }
              onError={handleImageError}
              className="max-h-[86vh] max-w-[92vw] object-contain rounded-md shadow-2xl"
            />

            <button
              type="button"
              aria-label="Next image"
              onClick={nextCarouselImage}
              className="absolute right-4 md:right-8 text-white hover:text-brand-gold transition-colors"
            >
              <ChevronRight className="h-10 w-10" />
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm tracking-wide">
              {carouselIndex + 1} / {normalizedGalleryImages.length}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ProjectDetails;
