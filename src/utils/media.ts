/**
 * Comprueba si una URL corresponde a YouTube.
 */
export function isYouTubeUrl(url?: string | null): boolean {
  if (!url) return false;
  return /(?:youtube\.com|youtu\.be)/i.test(url);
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
  let videoId = '';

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
