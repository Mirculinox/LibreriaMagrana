import React from 'react';
import type { HeatmapZone, DragDropPin } from './visualQuestionTypes';

function getClickPercent(e: React.MouseEvent<HTMLDivElement>): { x: number; y: number } {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
  const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
}

export interface HeatmapEditorProps {
  imageUrl: string | null;
  zones: HeatmapZone[];
  onChange: (zones: HeatmapZone[]) => void;
  lightMode?: boolean;
}

export function HeatmapEditor({
  imageUrl,
  zones,
  onChange,
  lightMode = false,
}: HeatmapEditorProps) {
  if (!imageUrl) {
    return (
      <div
        style={{
          borderRadius: '12px',
          border: `1px dashed ${lightMode ? '#fcd34d' : 'rgba(245,158,11,0.35)'}`,
          background: lightMode ? 'rgba(255,251,235,0.8)' : 'rgba(245,158,11,0.1)',
          color: lightMode ? '#92400e' : '#fcd34d',
          padding: '1rem',
          fontSize: '0.78rem',
          fontWeight: 600,
          textAlign: 'center',
        }}
      >
        Primero adjunta una imagen abajo para marcar la zona correcta sobre ella.
      </div>
    );
  }

  const handleAddZone = (e: React.MouseEvent<HTMLDivElement>) => {
    const pt = getClickPercent(e);
    onChange([...zones, { x: pt.x, y: pt.y, radius: 10 }]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.78rem' }}>
        <span style={{ fontWeight: 700, color: lightMode ? '#3f3f46' : '#fcd34d' }}>
          🎯 Haz clic en la imagen para marcar zona(s) correcta(s) ({zones.length})
        </span>
        {zones.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            style={{ background: 'transparent', border: 'none', color: '#f87171', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}
          >
            Limpiar zonas
          </button>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', background: 'rgba(0,0,0,0.32)', borderRadius: '12px', padding: '0.5rem', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div
          onClick={handleAddZone}
          style={{ position: 'relative', display: 'inline-block', cursor: 'crosshair', userSelect: 'none', maxWidth: '100%' }}
        >
          <img
            src={imageUrl}
            alt="Editor mapa de calor"
            draggable={false}
            style={{ maxHeight: '16rem', width: 'auto', maxWidth: '100%', borderRadius: '8px', display: 'block' }}
          />
          {zones.map((z, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: `${z.x}%`,
                top: `${z.y}%`,
                width: `${z.radius * 2}%`,
                aspectRatio: '1 / 1',
                transform: 'translate(-50%, -50%)',
                borderRadius: '9999px',
                background: 'rgba(16,185,129,0.28)',
                border: '2px solid #34d399',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: '10px', fontWeight: 900, color: '#fff', background: '#047857', padding: '1px 6px', borderRadius: '9999px' }}>
                {idx + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      {zones.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {zones.map((z, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.5rem 0.75rem',
                borderRadius: '10px',
                border: `1px solid ${lightMode ? '#e4e4e7' : 'rgba(255,255,255,0.1)'}`,
                background: lightMode ? '#fafafa' : 'rgba(255,255,255,0.03)',
                color: lightMode ? '#27272a' : '#e4e4e7',
                fontSize: '0.78rem',
              }}
            >
              <span style={{ fontWeight: 900, color: '#10b981' }}>Zona #{idx + 1}</span>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: '140px' }}>
                <span style={{ opacity: 0.75 }}>Radio: {z.radius}%</span>
                <input
                  type="range"
                  min={4}
                  max={28}
                  step={1}
                  value={z.radius}
                  onChange={(e) => {
                    const next = [...zones];
                    next[idx] = { ...next[idx], radius: Number(e.target.value) };
                    onChange(next);
                  }}
                  style={{ flex: 1, accentColor: '#10b981' }}
                />
              </label>
              <button
                type="button"
                onClick={() => onChange(zones.filter((_, i) => i !== idx))}
                style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', fontWeight: 700, fontSize: '0.8rem' }}
                title="Eliminar zona"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export interface DragDropEditorProps {
  imageUrl: string | null;
  pins: DragDropPin[];
  onChange: (pins: DragDropPin[]) => void;
  lightMode?: boolean;
}

export function DragDropEditor({
  imageUrl,
  pins,
  onChange,
  lightMode = false,
}: DragDropEditorProps) {
  if (!imageUrl) {
    return (
      <div
        style={{
          borderRadius: '12px',
          border: `1px dashed ${lightMode ? '#a5b4fc' : 'rgba(99,102,241,0.35)'}`,
          background: lightMode ? 'rgba(238,242,255,0.8)' : 'rgba(99,102,241,0.1)',
          color: lightMode ? '#3730a3' : '#a5b4fc',
          padding: '1rem',
          fontSize: '0.78rem',
          fontWeight: 600,
          textAlign: 'center',
        }}
      >
        Primero adjunta una imagen abajo para colocar los puntos de arrastrar elementos.
      </div>
    );
  }

  const handleAddPin = (e: React.MouseEvent<HTMLDivElement>) => {
    const pt = getClickPercent(e);
    const id = `pin_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    onChange([...pins, { id, x: pt.x, y: pt.y, label: '', definition: '' }]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.78rem' }}>
        <span style={{ fontWeight: 700, color: lightMode ? '#3f3f46' : '#a5b4fc' }}>
          📍 Haz clic en la imagen para añadir puntos numerados ({pins.length})
        </span>
        {pins.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            style={{ background: 'transparent', border: 'none', color: '#f87171', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}
          >
            Limpiar puntos
          </button>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', background: 'rgba(0,0,0,0.32)', borderRadius: '12px', padding: '0.5rem', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div
          onClick={handleAddPin}
          style={{ position: 'relative', display: 'inline-block', cursor: 'crosshair', userSelect: 'none', maxWidth: '100%' }}
        >
          <img
            src={imageUrl}
            alt="Editor arrastrar elementos"
            draggable={false}
            style={{ maxHeight: '16rem', width: 'auto', maxWidth: '100%', borderRadius: '8px', display: 'block' }}
          />
          {pins.map((p, idx) => (
            <div
              key={p.id}
              style={{
                position: 'absolute',
                left: `${p.x}%`,
                top: `${p.y}%`,
                transform: 'translate(-50%, -50%)',
                width: '24px',
                height: '24px',
                borderRadius: '9999px',
                background: '#4f46e5',
                border: '2px solid #fff',
                color: '#fff',
                fontSize: '11px',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.45)',
                pointerEvents: 'none',
              }}
            >
              {idx + 1}
            </div>
          ))}
        </div>
      </div>

      {pins.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {pins.map((p, idx) => (
            <div
              key={p.id}
              style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr 1fr auto',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem',
                borderRadius: '10px',
                border: `1px solid ${lightMode ? '#e4e4e7' : 'rgba(255,255,255,0.1)'}`,
                background: lightMode ? '#fafafa' : 'rgba(255,255,255,0.03)',
              }}
            >
              <span style={{ width: '24px', height: '24px', borderRadius: '9999px', background: '#4f46e5', color: '#fff', fontSize: '0.75rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {idx + 1}
              </span>
              <input
                type="text"
                value={p.label}
                onChange={(e) => {
                  const next = [...pins];
                  next[idx] = { ...next[idx], label: e.target.value };
                  onChange(next);
                }}
                placeholder={`Etiqueta #${idx + 1} *`}
                style={{
                  width: '100%',
                  minWidth: 0,
                  padding: '0.4rem 0.6rem',
                  borderRadius: '8px',
                  fontSize: '0.78rem',
                  border: `1px solid ${lightMode ? '#d4d4d8' : 'rgba(255,255,255,0.15)'}`,
                  background: lightMode ? '#fff' : 'rgba(255,255,255,0.06)',
                  color: lightMode ? '#18181b' : '#fff',
                }}
              />
              <input
                type="text"
                value={p.definition || ''}
                onChange={(e) => {
                  const next = [...pins];
                  next[idx] = { ...next[idx], definition: e.target.value };
                  onChange(next);
                }}
                placeholder="Definición (opcional)"
                style={{
                  width: '100%',
                  minWidth: 0,
                  padding: '0.4rem 0.6rem',
                  borderRadius: '8px',
                  fontSize: '0.78rem',
                  border: `1px solid ${lightMode ? '#d4d4d8' : 'rgba(255,255,255,0.15)'}`,
                  background: lightMode ? '#fff' : 'rgba(255,255,255,0.06)',
                  color: lightMode ? '#18181b' : '#fff',
                }}
              />
              <button
                type="button"
                onClick={() => onChange(pins.filter((_, i) => i !== idx))}
                style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', fontWeight: 700, fontSize: '0.8rem' }}
                title="Quitar punto"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
