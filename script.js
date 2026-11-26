import './src/main.tsx';

/**
 * Coordinates mobile-friendly video playback: pauses off-screen muted videos
 * and resumes them smoothly when visible inside the viewport.
 */
function setupResponsiveVideoPlayback() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (!(video instanceof HTMLVideoElement)) return;
        if (video.dataset.userPaused === 'true') return;

        if (entry.isIntersecting) {
          if (video.currentSrc || video.getAttribute('src')) {
            video.play().catch(() => {});
          }
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.2 },
  );

  const observeAllVideos = () => {
    document.querySelectorAll('video[data-autoplay-managed="true"]').forEach((video) => {
      observer.observe(video);
    });
  };

  const mutationObserver = new MutationObserver(() => observeAllVideos());
  mutationObserver.observe(document.body, { childList: true, subtree: true });
  observeAllVideos();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupResponsiveVideoPlayback);
} else {
  setupResponsiveVideoPlayback();
}
