import React, { useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, Gamepad2, Github, Play } from 'lucide-react';
import { Project } from '../types';
import { useLang } from '../i18n';
import { getAssetUrl } from '../utils/assets';
import { ProjectModal } from './ProjectModal';
import { SequentialVideoPlayer } from './SequentialVideoPlayer';

/** Small icon links on a card (EPALE article, itch.io, GitHub). */
const ProjectLinks: React.FC<{ project: Project }> = ({ project }) => {
  const { itchio, github, articleUrl, articleLabel } = project.links;
  const cls =
    'w-9 h-9 rounded-full flex items-center justify-center text-white/80 border border-night-line hover:bg-white hover:text-ink transition-colors';
  return (
    <div className="flex items-center gap-1.5">
      {articleUrl && (
        <a href={articleUrl} target="_blank" rel="noreferrer" aria-label={articleLabel} title={articleLabel} className={cls}>
          <BookOpen className="w-4 h-4" />
        </a>
      )}
      {itchio && (
        <a href={itchio} target="_blank" rel="noreferrer" aria-label={`${project.title}: itch.io`} title="itch.io" className={cls}>
          <Gamepad2 className="w-4 h-4" />
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noreferrer" aria-label={`${project.title}: GitHub`} title="GitHub" className={cls}>
          <Github className="w-4 h-4" />
        </a>
      )}
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const { t, content } = useLang();
  // Store the id, not the object, so an open dialog follows a language switch.
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [featured, ...others] = content.projects;
  const selected = content.projects.find((p) => p.id === selectedId);

  const open = (project: Project, e: React.MouseEvent<HTMLElement>) => {
    opener.current = e.currentTarget;
    setSelectedId(project.id);
  };
  const close = () => {
    setSelectedId(null);
    opener.current?.focus();
  };

  return (
    <section id="works" className="bg-night text-white/75 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">{t.work.title}</h2>

        {/* ===== Featured: CookLab ===== */}
        <article className="mt-8">
          <div className="aspect-[1920/1074] rounded-xl overflow-hidden border border-night-line bg-black">
            <SequentialVideoPlayer videos={featured.videos} fallbackImage={featured.coverImage} alt={t.work.screenshotAlt} />
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-accent-soft">
                {featured.categoryLabel} · {featured.year}
              </p>
              <h3 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-white">{featured.title}</h3>
              <p className="mt-3 text-base leading-relaxed">{featured.subtitle}.</p>
              <p className="mt-3 text-sm text-white/60">{featured.techStack.join(' · ')}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {featured.links.demoUrl && (
                  <a
                    href={getAssetUrl(featured.links.demoUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-white text-sm font-bold hover:bg-white hover:text-ink transition-colors"
                  >
                    <Play className="w-4 h-4" /> {t.work.demoCta}
                  </a>
                )}
                <button
                  type="button"
                  onClick={(e) => open(featured, e)}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white text-ink text-sm font-bold hover:bg-accent hover:text-white transition-colors cursor-pointer"
                >
                  {t.work.featuredCta} <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              {featured.links.demoUrl && <p className="mt-2.5 text-xs text-white/60">{t.work.demoNote}</p>}
            </div>
            <ul className="lg:col-span-7 space-y-3 text-[15px] leading-relaxed">
              {featured.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-2 w-2 h-2 bg-accent shrink-0" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* ===== Other projects ===== */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {others.map((project) => (
            <article key={project.id} className="flex flex-col rounded-xl overflow-hidden bg-night-2 border border-night-line">
              <div className="aspect-video bg-black">
                <SequentialVideoPlayer videos={project.videos} fallbackImage={project.coverImage} alt={project.title} />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs font-semibold text-accent-soft">{project.categoryLabel}</p>
                <h3 className="mt-1 text-lg font-bold text-white leading-snug">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{project.subtitle}.</p>
                {project.role && (
                  <p className="mt-2 text-xs text-white/60">
                    {t.work.role}: {project.role}
                  </p>
                )}
                <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={(e) => open(project, e)}
                    className="inline-flex items-center gap-1 text-sm font-bold text-white hover:text-accent-soft cursor-pointer"
                  >
                    {t.work.details} <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={close} />}
    </section>
  );
};
