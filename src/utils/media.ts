/**
 * Comprueba si una URL corresponde a YouTube.
 */
export function isYouTubeUrl(url?: string | null): boolean {
  if (!url) return false;
  return /(?:youtube\.com|youtube-nocookie\.com|youtu\.be)/i.test(url);
}

const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

/**
 * Extrae el ID de vídeo de 11 caracteres desde cualquier formato de URL de YouTube
 * (watch, youtu.be, shorts, live, embed, youtube-nocookie) o desde un ID directo.
 * Devuelve '' si no es un enlace o ID de YouTube válido.
 */
export function extractYouTubeId(urlOrId?: string | null): string {
  if (!urlOrId) return '';
  const trimmed = urlOrId.trim();
  if (!trimmed) return '';

  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  let candidate = '';
  try {
    const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    const host = parsed.hostname.toLowerCase();
    const isYtHost =
      host === 'youtu.be' ||
      host.endsWith('.youtu.be') ||
      host === 'youtube.com' ||
      host.endsWith('.youtube.com') ||
      host === 'youtube-nocookie.com' ||
      host.endsWith('.youtube-nocookie.com');

    if (!isYtHost) return '';

    if (host === 'youtu.be' || host.endsWith('.youtu.be')) {
      candidate = parsed.pathname.split('/').filter(Boolean)[0] || '';
    } else if (parsed.pathname.startsWith('/embed/')) {
      candidate = parsed.pathname.split('/embed/')[1]?.split('/')[0] || '';
    } else if (parsed.pathname.startsWith('/shorts/')) {
      candidate = parsed.pathname.split('/shorts/')[1]?.split('/')[0] || '';
    } else if (parsed.pathname.startsWith('/live/')) {
      candidate = parsed.pathname.split('/live/')[1]?.split('/')[0] || '';
    } else if (parsed.searchParams.get('v')) {
      candidate = parsed.searchParams.get('v') || '';
    }
  } catch {
    return '';
  }

  return YOUTUBE_ID_REGEX.test(candidate) ? candidate : '';
}

export interface YouTubeEmbedOptions {
  autoplay?: boolean;
  start?: number | string | null;
  end?: number | string | null;
  hl?: string | null;
  nocookie?: boolean;
}

/**
 * Genera una URL de embed de YouTube con dominio privado (`youtube-nocookie.com`)
 * lista para incrustar en un iframe sin cookies de seguimiento.
 */
export function getYouTubeNoCookieEmbedUrl(
  urlOrId?: string | null,
  options: YouTubeEmbedOptions = {}
): string {
  const videoId = extractYouTubeId(urlOrId);
  if (!videoId) return '';

  const host = options.nocookie === false ? 'www.youtube.com' : 'www.youtube-nocookie.com';
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
  });

  if (options.autoplay) {
    params.set('autoplay', '1');
  }
  if (options.hl && options.hl.trim()) {
    params.set('hl', options.hl.trim().slice(0, 5));
  }

  const startSec =
    options.start !== undefined && options.start !== null && options.start !== ''
      ? Number(options.start)
      : NaN;
  const endSec =
    options.end !== undefined && options.end !== null && options.end !== ''
      ? Number(options.end)
      : NaN;

  if (!Number.isNaN(startSec) && startSec >= 0) {
    params.set('start', String(Math.floor(startSec)));
  }
  if (!Number.isNaN(endSec) && endSec > 0) {
    params.set('end', String(Math.floor(endSec)));
  }

  return `https://${host}/embed/${videoId}?${params.toString()}`;
}

/**
 * Convierte cualquier enlace de YouTube (watch, youtu.be, shorts, embed o ID directo)
 * a una URL de embed lista para iframe, con soporte opcional de inicio y fin en segundos.
 */
export function getYouTubeEmbedUrl(
  url?: string | null,
  start?: number | string | null,
  end?: number | string | null
): string {
  if (!url) return '';
  let videoId = extractYouTubeId(url);
  if (!videoId) {
    // Fallback permisivo por retrocompatibilidad con IDs personalizados en tests antiguos
    if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split(/[?#]/)[0];
    } else if (url.includes('youtube.com/shorts/')) {
      videoId = url.split('youtube.com/shorts/')[1].split(/[?#]/)[0];
    } else if (url.includes('youtube.com/embed/')) {
      videoId = url.split('youtube.com/embed/')[1].split(/[?#]/)[0];
    } else if (url.includes('v=')) {
      videoId = url.split('v=')[1].split(/[&?#]/)[0];
    } else {
      videoId = url.trim();
    }
  }

  if (!videoId) return '';

  let embedUrl = `https://www.youtube.com/embed/${videoId}?rel=0`;
  const startSec = start !== undefined && start !== null && start !== '' ? Number(start) : NaN;
  const endSec = end !== undefined && end !== null && end !== '' ? Number(end) : NaN;

  if (!Number.isNaN(startSec) && startSec >= 0) {
    embedUrl += `&start=${Math.floor(startSec)}`;
  }
  if (!Number.isNaN(endSec) && endSec > 0) {
    embedUrl += `&end=${Math.floor(endSec)}`;
  }

  return embedUrl;
}

/**
 * Genera la URL de un código QR para compartir enlaces de salas/actividades.
 */
export function buildQrCodeUrl(targetUrl: string, size = 240, margin = 1): string {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(
    targetUrl
  )}&margin=${margin}`;
}
