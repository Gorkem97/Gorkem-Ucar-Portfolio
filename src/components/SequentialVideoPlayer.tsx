import React, { useState, useRef, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';
import { getAssetUrl } from '../utils/assets';
import { useLang } from '../i18n';

interface SequentialVideoPlayerProps {
  videos?: string[];
  fallbackImage?: string;
  alt: string;
  className?: string;
}

/** Every clip in public/videos has a poster frame next to it with the same name. */
const posterFor = (videoSrc: string) => videoSrc.replace(/\.mp4$/, '.jpg');

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Plays a project's clips one after another.
 * Bandwidth rules: nothing is downloaded until the player is near the viewport,
 * only the active clip is ever mounted, and playback pauses when scrolled away.
 */
export const SequentialVideoPlayer: React.FC<SequentialVideoPlayerProps> = ({
  videos,
  fallbackImage,
  alt,
  className = '',
}) => {
  const { t } = useLang();
  const validVideos = videos ?? [];
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failed, setFailed] = useState<Set<number>>(new Set());
  const [inView, setInView] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [paused, setPaused] = useState(prefersReducedMotion);

  useEffect(() => {
    setActiveIndex(0);
    setFailed(new Set());
  }, [videos]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || validVideos.length === 0) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setHasEnteredView(true);
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [validVideos.length]);

  // Play only while visible and not paused by the user.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (inView && !paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [inView, paused, activeIndex, hasEnteredView]);

  const allFailed = validVideos.length > 0 && failed.size === validVideos.length;

  if (validVideos.length === 0 || allFailed) {
    if (!fallbackImage) return null;
    return (
      <img
        src={getAssetUrl(fallbackImage)}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  const nextPlayable = (from: number) => {
    for (let step = 1; step <= validVideos.length; step++) {
      const candidate = (from + step) % validVideos.length;
      if (!failed.has(candidate)) return candidate;
    }
    return from;
  };

  const activeSrc = validVideos[activeIndex];
  const poster = getAssetUrl(posterFor(activeSrc));

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-black">
      {/* Poster is always underneath, so there is no black flash between clips. */}
      <img
        src={poster}
        alt={t.video.alt(alt)}
        loading="lazy"
        className={`absolute inset-0 w-full h-full object-cover ${className}`}
      />

      {hasEnteredView && (
        <video
          key={activeSrc}
          ref={videoRef}
          src={getAssetUrl(activeSrc)}
          poster={poster}
          muted
          playsInline
          autoPlay={!paused}
          loop={validVideos.length === 1}
          preload="metadata"
          aria-hidden="true"
          onEnded={() => setActiveIndex((i) => nextPlayable(i))}
          onError={() => {
            setFailed((prev) => new Set(prev).add(activeIndex));
            setActiveIndex((i) => nextPlayable(i));
          }}
          className={`absolute inset-0 w-full h-full object-cover ${className}`}
        />
      )}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setPaused((p) => !p);
        }}
        aria-label={paused ? t.video.play(alt) : t.video.pause(alt)}
        className="absolute top-2.5 left-2.5 z-20 w-8 h-8 rounded-full bg-night/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-night transition-colors cursor-pointer"
      >
        {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>

      {validVideos.length > 1 && (
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-20 bg-night/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
          <span className="text-[10px] font-mono font-semibold text-white/90">
            {activeIndex + 1}/{validVideos.length}
          </span>
        </div>
      )}
    </div>
  );
};
