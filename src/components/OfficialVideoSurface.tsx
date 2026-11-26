import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';

interface OfficialVideoSurfaceProps {
  mp4Url: string;
  hlsUrl?: string;
  musicUrl?: string;
  posterUrl: string;
  title: string;
  seekSeconds?: number;
  className?: string;
  showControls?: boolean;
  isBackground?: boolean;
  priority?: boolean;
  controlsClassName?: string;
}

export function OfficialVideoSurface({
  mp4Url,
  hlsUrl,
  musicUrl,
  posterUrl,
  title,
  seekSeconds = 0,
  className = '',
  showControls = true,
  isBackground = false,
  priority = false,
  controlsClassName = 'bottom-4 right-4',
}: OfficialVideoSurfaceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  // Defer off-screen video network downloads until the section approaches the viewport
  useEffect(() => {
    if (priority || shouldLoad) return;
    const target = containerRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '350px 0px' },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [priority, shouldLoad]);

  useEffect(() => {
    if (!shouldLoad) return;
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    setVideoReady(false);

    const startPlayback = () => {
      if (cancelled) return;
      if (seekSeconds > 0 && video.duration && video.duration > seekSeconds) {
        video.currentTime = seekSeconds;
      }
      video
        .play()
        .then(() => {
          if (!cancelled) {
            setIsPlaying(true);
            setVideoReady(true);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setIsPlaying(false);
          }
        });
    };

    video.src = mp4Url;
    video.load();
    video.addEventListener('loadedmetadata', startPlayback);

    const handleError = () => {
      if (cancelled || !hlsUrl) return;
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = hlsUrl;
        video.load();
      }
    };

    video.addEventListener('error', handleError);

    return () => {
      cancelled = true;
      video.removeEventListener('loadedmetadata', startPlayback);
      video.removeEventListener('error', handleError);
    };
  }, [mp4Url, hlsUrl, shouldLoad]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad || seekSeconds === undefined) return;
    if (video.readyState >= 1 && Math.abs(video.currentTime - seekSeconds) > 2) {
      if (!video.duration || video.duration > seekSeconds) {
        video.currentTime = seekSeconds;
      }
      if (!isPlaying && video.dataset.userPaused !== 'true') {
        video.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  }, [seekSeconds, shouldLoad]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.dataset.userPaused = 'false';
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.dataset.userPaused = 'true';
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0.65;
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    } else {
      audio.pause();
      setIsMusicPlaying(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`video-stage relative w-full h-full overflow-hidden bg-[#090B10] ${className}`}
    >
      {musicUrl && (
        <audio
          ref={audioRef}
          src={musicUrl}
          loop
          preload="none"
          aria-label="Ragnarok: The New World soundtrack"
        />
      )}

      {/* Compressed Poster (eager high-priority on Hero, lazy off-screen) */}
      <img
        src={posterUrl}
        alt={title}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          videoReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      />

      <video
        ref={videoRef}
        poster={posterUrl}
        muted
        loop
        playsInline
        autoPlay={priority}
        preload={priority ? 'auto' : 'none'}
        data-autoplay-managed="true"
        aria-label={title}
        onCanPlay={() => setVideoReady(true)}
        className="relative z-10 w-full h-full object-cover"
      />

      {showControls && !isBackground && (
        <div className={`absolute z-30 flex items-center gap-2 ${controlsClassName}`}>
          {musicUrl && (
            <button
              type="button"
              onClick={toggleMusic}
              aria-pressed={isMusicPlaying}
              aria-label={isMusicPlaying ? 'Pause game music' : 'Play game music'}
              title={isMusicPlaying ? 'Pause game music' : 'Play game music'}
              className={`relative flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-lg border backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E5A93C] ${
                isMusicPlaying
                  ? 'bg-[#090B10]/90 text-[#E5A93C] border-[#E5A93C]/70'
                  : 'bg-[#090B10]/80 hover:bg-[#090B10] text-[#F5F3EE] border-white/15'
              }`}
            >
              <Music className="w-4 h-4" />
              {!isMusicPlaying && (
                <span
                  aria-hidden="true"
                  className="absolute w-5 h-[1.5px] bg-[#A9B1C2] rotate-45 rounded-full"
                />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-lg bg-[#090B10]/80 hover:bg-[#090B10] text-[#F5F3EE] border border-white/15 backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E5A93C]"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
        </div>
      )}
    </div>
  );
}
