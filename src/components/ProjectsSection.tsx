import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Gamepad2, Github } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { SequentialVideoPlayer } from './SequentialVideoPlayer';

/** Small icon links shown on a card (itch.io, GitHub, article). */
const ProjectLinks: React.FC<{ project: Project }> = ({ project }) => {
  const { itchio, github, articleUrl, articleLabel } = project.links;
  const cls =
    'w-8 h-8 rounded-full flex items-center justify-center text-[#1E232A] bg-[#FAF5EB] hover:bg-[#1E232A] hover:text-white transition-colors';
  return (
    <div className="flex items-center gap-1.5">
      {articleUrl && (
        <a href={articleUrl} target="_blank" rel="noreferrer" aria-label={articleLabel ?? 'Project article'} title={articleLabel} className={cls}>
          <BookOpen className="w-4 h-4" />
        </a>
      )}
      {itchio && (
        <a href={itchio} target="_blank" rel="noreferrer" aria-label={`Play ${project.title} on itch.io`} title="itch.io" className={cls}>
          <Gamepad2 className="w-4 h-4" />
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noreferrer" aria-label={`${project.title} source on GitHub`} title="GitHub" className={cls}>
          <Github className="w-4 h-4" />
        </a>
      )}
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [featured, ...others] = projectsData;

  return (
    <section id="works" className="py-16 sm:py-20 border-t border-[#EAE2D3]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E232A] tracking-tight">Selected work</h2>

        {/* ===== Featured: CookLab ===== */}
        <article className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden bg-white border border-[#EAE2D3]">
          <div className="p-6 sm:p-8 lg:p-10 flex flex-col">
            <p className="text-sm font-semibold text-[#C2532F]">
              {featured.categoryLabel} · {featured.year}
            </p>
            <h3 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1E232A] tracking-tight">{featured.title}</h3>
            <p className="mt-3 text-base text-[#3A404B] leading-relaxed">{featured.subtitle}.</p>
            <ul className="mt-5 space-y-2.5 text-sm sm:text-[15px] text-[#3A404B] leading-relaxed">
              {featured.features.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#F5AF38] shrink-0" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-[#4A505C]">{featured.techStack.join(' · ')}</p>
            <div className="mt-6 lg:mt-auto lg:pt-6">
              <button
                type="button"
                onClick={() => setSelected(featured)}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E232A] hover:text-[#1F5A63] cursor-pointer"
              >
                Architecture &amp; details <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="min-h-[260px] lg:min-h-0 bg-[#16324A]">
            <SequentialVideoPlayer videos={featured.videos} fallbackImage={featured.coverImage} alt={featured.title} />
          </div>
        </article>

        {/* ===== Other projects ===== */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {others.map((project) => (
            <article key={project.id} className="flex flex-col rounded-2xl overflow-hidden bg-white border border-[#EAE2D3]">
              <div className="aspect-video bg-[#14181F]">
                <SequentialVideoPlayer videos={project.videos} fallbackImage={project.coverImage} alt={project.title} />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-[#1E232A] leading-snug">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="text-left hover:text-[#1F5A63] cursor-pointer"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#1F5A63]">{project.categoryLabel}</p>
                <p className="mt-2.5 text-sm text-[#3A404B] leading-relaxed">{project.subtitle}.</p>
                {project.role && <p className="mt-1.5 text-xs text-[#4A505C]">Role: {project.role}</p>}
                <div className="mt-auto pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="text-sm font-bold text-[#1E232A] hover:text-[#1F5A63] cursor-pointer"
                  >
                    Details
                  </button>
                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
};
