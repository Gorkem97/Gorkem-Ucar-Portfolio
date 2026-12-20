import React, { useEffect, useRef } from 'react';
import { ExternalLink, Gamepad2, Github, BookOpen, Play, X } from 'lucide-react';
import { Project } from '../types';
import { useLang } from '../i18n';
import { getAssetUrl } from '../utils/assets';
import { SequentialVideoPlayer } from './SequentialVideoPlayer';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

/** Accessible project dialog: Escape closes, focus is trapped inside, page scroll is locked. */
export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { t } = useLang();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `project-title-${project.id}`;

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const { itchio, github, articleUrl, articleLabel, demoUrl } = project.links;
  const linkCls = 'inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-colors';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <div className="absolute inset-0 bg-night/80" onClick={onClose} aria-hidden="true" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-paper text-ink-2 rounded-xl border border-ink shadow-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.modal.close}
          className="absolute top-3 right-3 z-30 w-10 h-10 rounded-full bg-card border border-ink text-ink flex items-center justify-center hover:bg-ink hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-video bg-black">
          <SequentialVideoPlayer videos={project.videos} fallbackImage={project.coverImage} alt={project.title} />
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <header>
            <p className="text-sm font-semibold text-accent-ink">
              {project.categoryLabel} · {project.year}
            </p>
            <h3 id={titleId} className="mt-1 text-3xl font-extrabold">
              {project.title}
            </h3>
            {project.role && (
              <p className="mt-2 text-sm">
                <span className="font-bold text-ink">{t.modal.myRole}:</span> {project.role}
              </p>
            )}
          </header>

          {(demoUrl || itchio || github || articleUrl) && (
            <div className="flex flex-wrap gap-2.5">
              {demoUrl && (
                <a href={getAssetUrl(demoUrl)} target="_blank" rel="noreferrer" className={`${linkCls} bg-accent text-white hover:bg-ink`}>
                  <Play className="w-4 h-4" /> {t.modal.demo} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {itchio && (
                <a href={itchio} target="_blank" rel="noreferrer" className={`${linkCls} bg-ink text-white hover:bg-accent`}>
                  <Gamepad2 className="w-4 h-4" /> {t.modal.play} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {github && (
                <a href={github} target="_blank" rel="noreferrer" className={`${linkCls} border-2 border-ink text-ink hover:bg-ink hover:text-white`}>
                  <Github className="w-4 h-4" /> {t.modal.repo} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {articleUrl && (
                <a href={articleUrl} target="_blank" rel="noreferrer" className={`${linkCls} border-2 border-ink text-ink hover:bg-ink hover:text-white`}>
                  <BookOpen className="w-4 h-4" /> {articleLabel} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}

          <section>
            <h4 className="text-sm font-bold text-ink">{t.modal.overview}</h4>
            <p className="mt-2 text-[15px] leading-relaxed">{project.longDescription}</p>
          </section>

          {project.features.length > 0 && (
            <section>
              <h4 className="text-sm font-bold text-ink">{t.modal.features}</h4>
              <ul className="mt-2 space-y-2 text-[15px] leading-relaxed">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="mt-2 w-2 h-2 bg-accent shrink-0" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.technicalHighlights.length > 0 && (
            <section>
              <h4 className="text-sm font-bold text-ink">{t.modal.engineering}</h4>
              <ul className="mt-2 space-y-2 text-[15px] leading-relaxed">
                {project.technicalHighlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="mt-2 w-2 h-2 border-2 border-accent shrink-0" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h4 className="text-sm font-bold text-ink">{t.modal.tech}</h4>
            <p className="mt-2 text-sm">{project.techStack.join(' · ')}</p>
          </section>
        </div>
      </div>
    </div>
  );
};
