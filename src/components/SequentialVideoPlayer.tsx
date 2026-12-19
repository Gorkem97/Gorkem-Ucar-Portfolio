import React, { useState, useRef, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';
import { getAssetUrl } from '../utils/assets';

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
    if (!fallbackImage) {
      return <BlueprintPlaceholder label={alt} />;
    }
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
    <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-[#14181F]">
      {/* Poster is always underneath, so there is no black flash between clips. */}
      <img
        src={poster}
        alt={`${alt}: gameplay preview`}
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
        aria-label={paused ? `Play ${alt} preview` : `Pause ${alt} preview`}
        className="absolute bottom-2.5 left-2.5 z-20 w-8 h-8 rounded-full bg-[#1E232A]/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#1E232A] transition-colors cursor-pointer"
      >
        {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>

      {validVideos.length > 1 && (
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-20 bg-[#1E232A]/75 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
          <span className="text-[10px] font-mono font-semibold text-white/90">
            {activeIndex + 1}/{validVideos.length}
          </span>
        </div>
      )}
    </div>
  );
};

/**
 * Shown for projects without public media (e.g. client work):
 * a stylised 2D kitchen floor plan instead of a stock photo.
 */
const BlueprintPlaceholder: React.FC<{ label: string }> = ({ label }) => (
  <div
    role="img"
    aria-label={`${label}: stylised floor plan illustration`}
    className="relative w-full h-full bg-[#16324A] overflow-hidden"
  >
    <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="bp-minor" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0H0V10" fill="none" stroke="#2B5578" strokeWidth="0.5" />
        </pattern>
        <pattern id="bp-major" width="50" height="50" patternUnits="userSpaceOnUse">
          <rect width="50" height="50" fill="url(#bp-minor)" />
          <path d="M50 0H0V50" fill="none" stroke="#3A6A92" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="320" height="200" fill="url(#bp-major)" />
      {/* Walls with a door gap and a window */}
      <path d="M60 30H260V170H175M145 170H60V30" fill="none" stroke="#E8F1F8" strokeWidth="5" strokeLinejoin="miter" />
      <path d="M145 170A30 30 0 0 1 175 140" fill="none" stroke="#9CC3E0" strokeWidth="1" strokeDasharray="3 2" />
      <path d="M110 30H170" stroke="#7FB8E6" strokeWidth="5" />
      {/* Wall-mounted counters */}
      <rect x="64" y="34" width="120" height="22" fill="#F5AF38" fillOpacity="0.85" />
      <rect x="234" y="34" width="22" height="80" fill="#F5AF38" fillOpacity="0.85" />
      {/* Island with snapping guides */}
      <rect x="118" y="88" width="70" height="32" fill="none" stroke="#F5AF38" strokeWidth="2" />
      <path d="M118 78V130M188 78V130M108 88H198" stroke="#E26D46" strokeWidth="0.8" strokeDasharray="4 3" />
      {/* Equipment */}
      <circle cx="84" cy="45" r="6" fill="none" stroke="#1E232A" strokeWidth="1.5" />
      <circle cx="104" cy="45" r="6" fill="none" stroke="#1E232A" strokeWidth="1.5" />
      <rect x="140" y="38" width="30" height="14" fill="none" stroke="#1E232A" strokeWidth="1.5" />
      {/* Dimension line */}
      <path d="M60 186H260M60 182V190M260 182V190" stroke="#9CC3E0" strokeWidth="0.8" />
      <text x="160" y="196" textAnchor="middle" fontSize="7" fill="#9CC3E0" fontFamily="monospace">6.40 m</text>
    </svg>
    <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#1E232A]/75 text-[10px] font-semibold text-white/90 border border-white/20">
      Client project: screenshots coming soon
    </span>
  </div>
);
