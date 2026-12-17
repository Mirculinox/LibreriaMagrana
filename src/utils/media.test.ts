import { describe, it, expect } from 'vitest';
import {
  extractYouTubeId,
  getYouTubeNoCookieEmbedUrl,
  isYouTubeUrl,
} from './media';

describe('YouTube media helpers', () => {
  it('extracts video IDs from all standard YouTube URL formats and raw IDs', () => {
    expect(extractYouTubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeId('https://youtu.be/dQw4w9WgXcQ?t=42')).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeId('https://www.youtube.com/shorts/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeId('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0')).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeId('dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('returns empty string for invalid URLs or non-YouTube domains', () => {
    expect(extractYouTubeId('')).toBe('');
    expect(extractYouTubeId('https://vimeo.com/123456789')).toBe('');
    expect(extractYouTubeId('not-a-valid-id')).toBe('');
  });

  it('builds privacy-enhanced youtube-nocookie embed URLs', () => {
    const url = getYouTubeNoCookieEmbedUrl('https://youtu.be/dQw4w9WgXcQ', {
      autoplay: true,
      hl: 'ca',
      start: 15,
    });
    expect(url).toContain('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?');
    expect(url).toContain('rel=0');
    expect(url).toContain('modestbranding=1');
    expect(url).toContain('autoplay=1');
    expect(url).toContain('hl=ca');
    expect(url).toContain('start=15');
    expect(isYouTubeUrl(url)).toBe(true);
  });
});
