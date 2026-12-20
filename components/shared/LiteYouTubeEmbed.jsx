"use client";

import { useEffect, useRef, useState } from "react";

const LiteYouTubeEmbed = ({ videoId, title, onPlay, className = "" }) => {
  const [isActivated, setIsActivated] = useState(false);
  const iframeRef = useRef(null);
  const safeVideoId = encodeURIComponent(videoId);

  useEffect(() => {
    if (isActivated) {
      iframeRef.current?.focus();
    }
  }, [isActivated]);

  const handleActivate = () => {
    setIsActivated(true);
    if (typeof onPlay === "function") {
      onPlay();
    }
  };

  if (isActivated) {
    return (
      <iframe
        ref={iframeRef}
        tabIndex={-1}
        src={`https://www.youtube-nocookie.com/embed/${safeVideoId}?autoplay=1&rel=0`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title={title}
        className={`w-full h-full border-0 ${className}`}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={handleActivate}
      aria-label={`Play video: ${title}`}
      className={`group relative block w-full h-full overflow-hidden bg-black cursor-pointer text-left ${className}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${safeVideoId}/hqdefault.jpg`}
        alt={title}
        width={480}
        height={360}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-200 flex items-center justify-center"
      >
        <span className="w-16 h-11 rounded-xl bg-[#CE2523] group-hover:bg-[#b51d1b] shadow-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
          <svg
            viewBox="0 0 24 24"
            fill="white"
            className="w-7 h-7 ml-0.5"
            aria-hidden="true"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
};

export default LiteYouTubeEmbed;
