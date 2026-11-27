export type TrackingEventName =
  | 'PAGE VIEW'
  | 'CTA HEADER'
  | 'CTA HERO'
  | 'CTA MIDDLE'
  | 'CTA FINAL';

interface TrackPayload {
  lang?: string;
  angle?: string;
}

const SHEET_TRACKING_URL =
  'https://script.google.com/macros/s/AKfycbwFSB1JKfmuoSDC6bAeWtxsc4WuTLPkDpJfk363TaOGW-pyJKtYMEYLqFaEoJmTdduH/exec';

let pageViewFired = false;

function detectDevice(): 'Mobile' | 'Desktop' {
  if (typeof window === 'undefined') return 'Desktop';
  if (
    window.innerWidth < 768 ||
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    )
  ) {
    return 'Mobile';
  }
  return 'Desktop';
}

export function trackEvent(
  event: TrackingEventName,
  meta: TrackPayload = {},
): void {
  if (typeof window === 'undefined') return;

  if (event === 'PAGE VIEW') {
    if (pageViewFired) return;
    pageViewFired = true;
  }

  const body = JSON.stringify({
    event,
    lang: meta.lang ?? 'en',
    angle: meta.angle ?? '',
    device: detectDevice(),
    url: window.location.href,
    referrer: document.referrer || '',
  });

  try {
    void fetch(SHEET_TRACKING_URL, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: {
        'Content-Type': 'text/plain;charset=UTF-8',
      },
      body,
    });
  } catch {
    // Tracking must never block user navigation or UI rendering
  }
}
