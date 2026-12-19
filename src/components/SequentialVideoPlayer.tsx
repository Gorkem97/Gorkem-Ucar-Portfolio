import React, { useState, useRef, useEffect, useCallback } from 'react';
import { getAssetUrl } from '../utils/assets';

interface SequentialVideoPlayerProps {
  videos?: string[];
  fallbackImage?: string;
  alt: string;
  className?: string;
}

export const SequentialVideoPlayer: React.FC<SequentialVideoPlayerProps> = ({
  videos,
  fallbackImage,
  alt,
  className = '',
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIndices, setFailedIndices] = useState<Set<number>>(new Set());
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const validVideos = videos || [];
  const hasVideos = validVideos.length > 0;

  // Reset indices on videos prop change
  useEffect(() => {
    videoRefs.current = videoRefs.current.slice(0, validVideos.length);
    setActiveIndex(0);
    setFailedIndices(new Set());
  }, [videos, validVideos.length]);

  // Ensure active video is played reliably
  const playActiveVideo = useCallback((index: number) => {
    const el = videoRefs.current[index];
    if (el) {
      el.defaultMuted = true;
      el.muted = true;
      el.playsInline = true;
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay policy fallback
        });
      }
    }
  }, []);

  useEffect(() => {
    if (!hasVideos) return;
    playActiveVideo(activeIndex);
  }, [activeIndex, hasVideos, playActiveVideo]);

  // When a video finishes, immediately play the next one and crossfade
  const handleEnded = (index: number) => {
    if (validVideos.length <= 1) {
      // Loop single video seamlessly
      const el = videoRefs.current[0];
      if (el) {
        el.currentTime = 0;
        el.play().catch(() => {});
      }
      return;
    }

    const nextIndex = (index + 1) % validVideos.length;
    const nextVideoEl = videoRefs.current[nextIndex];
    if (nextVideoEl) {
      nextVideoEl.currentTime = 0;
      nextVideoEl.defaultMuted = true;
      nextVideoEl.muted = true;
      nextVideoEl.playsInline = true;
      nextVideoEl.play().catch(() => {});
    }
    setActiveIndex(nextIndex);
  };

  const handleError = (index: number) => {
    setFailedIndices((prev) => {
      const updated = new Set(prev);
      updated.add(index);
      return updated;
    });
  };

  // If no videos provided or all video files failed, render fallback image
  if (!hasVideos || failedIndices.size === validVideos.length) {
    if (!fallbackImage) {
      return <BlueprintPlaceholder label={alt} />;
    }
    return (
      <img
        src={getAssetUrl(fallbackImage)}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${className}`}
      />
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#14181F]">
      {validVideos.map((videoSrc, idx) => {
        const isActive = idx === activeIndex;
        return (
          <video
            key={videoSrc}
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={getAssetUrl(videoSrc)}
            autoPlay={idx === 0}
            muted
            playsInline
            loop={validVideos.length === 1}
            preload="auto"
            onEnded={() => handleEnded(idx)}
            onError={() => handleError(idx)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
            } ${className}`}
          />
        );
      })}

      {/* Multiple clip sequence indicator badge */}
      {validVideos.length > 1 && (
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-20 bg-[#1E232A]/75 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
          <div className="w-1.5 h-1.5 rounded-full bg-[#38D39F] animate-pulse" />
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
