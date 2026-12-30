import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import PageMeta from '../components/PageMeta';
import { ProjectType } from '../types';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<ProjectType | 'All'>('All');
  const pageTitle =
    'Projects | Rudra Developers | Navi Mumbai, Kharghar, Upper Kharghar, Taloja & Panvel Real Estate';
  const pageDescription =
    'Explore luxury residential and commercial projects by Rudra Developers across Navi Mumbai, including Taloja, Kharghar, Upper Kharghar, and Panvel.';

  const filteredProjects = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  return (
    <>
      <PageMeta title={pageTitle} description={pageDescription} />
      <div className="w-full pt-20">
        <Reveal
          as="div"
          className="bg-brand-dark text-white py-16 text-center"
          direction="up"
          distance={20}
          duration={700}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Projects</h1>
          <p className="text-brand-gold uppercase tracking-widest text-sm">
            Discover your dream space
          </p>
        </Reveal>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => setFilter('All')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === 'All' ? 'bg-brand-dark text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              All Projects
            </button>
            {Object.values(ProjectType).map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === type ? 'bg-brand-dark text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              No projects found in this category.
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Projects;
