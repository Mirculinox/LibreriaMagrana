import React, { useEffect, useMemo, useState } from 'react';
import { extractYouTubeId, getYouTubeNoCookieEmbedUrl } from '../../utils/media';

export interface TutorialVideoItem {
  slug: string;
  title: string;
  description?: string;
  duration_label?: string;
  app?: string;
  section?: string;
  role?: 'teacher' | 'student' | 'all';
  youtube_url_es?: string;
  youtube_url_ca?: string;
  is_published?: boolean;
  sort_order?: number;
}

export interface TutorialVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  tutorials: TutorialVideoItem[];
  initialSlug?: string;
  locale?: string;
  sectionTitle?: string;
  portalTutorialsUrl?: string;
}

export const TutorialVideoModal: React.FC<TutorialVideoModalProps> = ({
  isOpen,
  onClose,
  tutorials,
  initialSlug,
  locale = 'es',
  sectionTitle,
  portalTutorialsUrl = 'https://magranaedu.com/dashboard/tutorials',
}) => {
  const defaultLang: 'es' | 'ca' =
    locale === 'ca' || locale === 'va' ? 'ca' : 'es';

  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialSlug || tutorials[0]?.slug || ''
  );
  const [videoLang, setVideoLang] = useState<'es' | 'ca'>(defaultLang);

  useEffect(() => {
    if (!isOpen) return;
    setVideoLang(defaultLang);
    if (initialSlug && tutorials.some((t) => t.slug === initialSlug)) {
      setSelectedSlug(initialSlug);
    } else if (tutorials[0]?.slug) {
      setSelectedSlug(tutorials[0].slug);
    }
  }, [isOpen, initialSlug, tutorials, defaultLang]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const activeTutorial = useMemo(() => {
    if (!tutorials.length) return null;
    return tutorials.find((t) => t.slug === selectedSlug) || tutorials[0];
  }, [tutorials, selectedSlug]);

  if (!isOpen || !activeTutorial) return null;

  const esId = extractYouTubeId(activeTutorial.youtube_url_es);
  const caId = extractYouTubeId(activeTutorial.youtube_url_ca);
  const hasBothLangs = Boolean(esId && caId);

  const effectiveLang: 'es' | 'ca' =
    videoLang === 'ca' ? (caId ? 'ca' : 'es') : esId ? 'es' : caId ? 'ca' : 'es';
  const activeVideoId = effectiveLang === 'ca' ? caId : esId;
  const embedUrl = activeVideoId
    ? getYouTubeNoCookieEmbedUrl(activeVideoId, {
        autoplay: false,
        hl: effectiveLang,
      })
    : '';
  const watchUrl = activeVideoId
    ? `https://www.youtube.com/watch?v=${activeVideoId}`
    : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeTutorial.title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        backgroundColor: 'rgba(2, 6, 23, 0.78)',
        backdropFilter: 'blur(6px)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '920px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#0f172a',
          color: '#f8fafc',
          borderRadius: '20px',
          border: '1px solid rgba(148, 163, 184, 0.22)',
          boxShadow: '0 28px 64px rgba(0, 0, 0, 0.55)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '16px 20px',
            borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
            backgroundColor: '#111c33',
          }}
        >
          <div style={{ minWidth: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: 'rgba(159, 18, 57, 0.22)',
                border: '1px solid rgba(244, 63, 94, 0.35)',
                color: '#fda4af',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            </div>
            <div style={{ minWidth: 0 }}>
              {sectionTitle && (
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#fda4af',
                    marginBottom: '2px',
                  }}
                >
                  {sectionTitle}
                </div>
              )}
              <h3
                style={{
                  margin: 0,
                  fontSize: '1.02rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {activeTutorial.title}
              </h3>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            {hasBothLangs && (
              <div
                style={{
                  display: 'inline-flex',
                  backgroundColor: 'rgba(15, 23, 42, 0.8)',
                  borderRadius: '10px',
                  padding: '2px',
                  border: '1px solid rgba(148, 163, 184, 0.22)',
                }}
              >
                {(['es', 'ca'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setVideoLang(lang)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '8px',
                      border: 'none',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      backgroundColor: effectiveLang === lang ? '#9F1239' : 'transparent',
                      color: effectiveLang === lang ? '#ffffff' : '#94a3b8',
                    }}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar videotutorial"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                border: '1px solid rgba(148, 163, 184, 0.25)',
                backgroundColor: 'rgba(30, 41, 59, 0.7)',
                color: '#cbd5e1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div style={{ overflowY: 'auto', padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Playlist pills when multiple videos */}
          {tutorials.length > 1 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {tutorials.map((item, idx) => {
                const isSelected = item.slug === activeTutorial.slug;
                const hasVideo = Boolean(
                  extractYouTubeId(item.youtube_url_es) || extractYouTubeId(item.youtube_url_ca)
                );
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setSelectedSlug(item.slug)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 12px',
                      borderRadius: '10px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: isSelected
                        ? '1px solid rgba(244, 63, 94, 0.65)'
                        : '1px solid rgba(148, 163, 184, 0.22)',
                      backgroundColor: isSelected
                        ? 'rgba(159, 18, 57, 0.28)'
                        : 'rgba(30, 41, 59, 0.55)',
                      color: isSelected ? '#ffffff' : '#cbd5e1',
                    }}
                  >
                    <span style={{ opacity: 0.7 }}>{idx + 1}.</span>
                    <span>{item.title}</span>
                    {item.duration_label && (
                      <span style={{ fontSize: '0.72rem', opacity: 0.75 }}>({item.duration_label})</span>
                    )}
                    {!hasVideo && (
                      <span
                        style={{
                          fontSize: '0.68rem',
                          padding: '1px 6px',
                          borderRadius: '999px',
                          backgroundColor: 'rgba(148, 163, 184, 0.18)',
                          color: '#94a3b8',
                        }}
                      >
                        Próximamente
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* 16:9 Player */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              paddingTop: '56.25%',
              borderRadius: '14px',
              overflow: 'hidden',
              backgroundColor: '#020617',
              border: '1px solid rgba(148, 163, 184, 0.18)',
            }}
          >
            {embedUrl ? (
              <iframe
                key={embedUrl}
                src={embedUrl}
                title={activeTutorial.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                }}
              />
            ) : (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '24px',
                  textAlign: 'center',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    backgroundColor: 'rgba(159, 18, 57, 0.18)',
                    border: '1px solid rgba(244, 63, 94, 0.32)',
                    color: '#fda4af',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.14v14l11-7-11-7z" />
                  </svg>
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc' }}>
                  Videotutorial disponible muy pronto
                </div>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8', maxWidth: '420px', lineHeight: 1.5 }}>
                  Estamos publicando este vídeo en YouTube. Cuando el enlace esté añadido, aparecerá aquí automáticamente.
                </div>
              </div>
            )}
          </div>

          {/* Description + Footer actions */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ flex: '1 1 320px', minWidth: 0 }}>
              {activeTutorial.description && (
                <p style={{ margin: 0, fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  {activeTutorial.description}
                </p>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              {watchUrl && (
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 12px',
                    borderRadius: '10px',
                    border: '1px solid rgba(148, 163, 184, 0.25)',
                    color: '#e2e8f0',
                    textDecoration: 'none',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                  }}
                >
                  Ver en YouTube ↗
                </a>
              )}
              {portalTutorialsUrl && (
                <a
                  href={portalTutorialsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 12px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(159, 18, 57, 0.22)',
                    border: '1px solid rgba(244, 63, 94, 0.35)',
                    color: '#fecdd3',
                    textDecoration: 'none',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                  }}
                >
                  Todos los tutoriales ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
