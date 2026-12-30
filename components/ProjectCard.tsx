import React, { useState } from 'react';
import { Project } from '../types';
import { MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { getRenderableImageUrls } from '../utils/imageUrl';
import { ASSETS } from '../constants';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const projectCoverImage = getRenderableImageUrls(project.coverImage || project.image);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageError = (event: React.SyntheticEvent) => {
    const target = event.currentTarget as unknown as EventTarget & {
      dataset: Record<string, string | undefined>;
      src: string;
    };

    const rawSourceUrl = target.dataset.sourceUrl || project.coverImage || project.image;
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
    <Reveal className="w-full h-full" direction="up" distance={18} duration={700}>
      <div className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
        <div className="relative h-64 overflow-hidden shrink-0">
          {!imageLoaded && <div className="absolute inset-0 bg-gray-200 animate-pulse" />}
          <img
            src={projectCoverImage[0]}
            data-source-url={project.coverImage || project.image}
            data-fallback-index="0"
            alt={project.imageAlt || project.title}
            onError={handleImageError}
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className="absolute top-4 right-4 bg-brand-gold text-brand-dark text-xs font-bold px-3 py-1 uppercase tracking-wider">
            {project.status}
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/70 to-transparent opacity-60"></div>
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
              {project.type}
            </span>
            <span className="text-sm font-semibold text-gray-900">{project.priceStart}</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-brand-dark mb-2 group-hover:text-brand-gold transition-colors">
            {project.title}
          </h3>
          <div className="flex items-center text-gray-500 text-sm mb-4">
            <MapPin className="h-4 w-4 mr-1" />
            {project.location}
          </div>
          <p className="text-gray-600 text-sm line-clamp-2 mb-6 flex-grow">{project.description}</p>

          <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
            <div className="flex space-x-2 text-xs text-gray-500">
              {project.bhk?.map((b) => (
                <span key={b} className="bg-gray-100 px-2 py-1 rounded">
                  {b}
                </span>
              ))}
            </div>
            <Link
              to={`/projects/${project.id}`}
              className="flex items-center text-brand-dark font-bold text-sm hover:text-brand-gold transition-colors"
            >
              Details <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

export default ProjectCard;
