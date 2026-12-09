import React, { useMemo, useRef, useState } from 'react';
import type { HeatmapZone, DragDropPin, DrawingStroke } from './visualQuestionTypes';

function getPointerPercent(
  e: React.PointerEvent<HTMLElement> | React.MouseEvent<HTMLElement>
): [number, number] {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
  const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
  return [Number(x.toFixed(2)), Number(y.toFixed(2))];
}

// ─── 1. HEATMAP (SEÑALAR ZONA EN IMAGEN) ──────────────────────────────────────
export interface HeatmapPlayerProps {
  imageUrl?: string | null;
  zones?: HeatmapZone[];
  value: { x: number; y: number } | null | undefined;
  onChange?: (val: { x: number; y: number }) => void;
  reviewMode?: boolean;
}

export function HeatmapPlayer({
  imageUrl,
  zones = [],
  value,
  onChange,
  reviewMode = false,
}: HeatmapPlayerProps) {
  if (!imageUrl) {
    return <p style={{ fontSize: '0.85rem', color: '#d97706', fontWeight: 600 }}>Esta pregunta no tiene imagen adjunta.</p>;
  }

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reviewMode || !onChange) return;
    const [x, y] = getPointerPercent(e);
    onChange({ x, y });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {!reviewMode && (
        <p style={{ fontSize: '0.82rem', fontWeight: 600, opacity: 0.85, margin: 0 }}>
          🎯 Toca o haz clic sobre la imagen para marcar tu respuesta.
        </p>
      )}
      <div style={{ display: 'flex', justifyContent: 'center', background: 'rgba(2,6,23,0.9)', borderRadius: '16px', padding: '0.5rem', border: '1px solid rgba(51,65,85,0.6)' }}>
        <div
          onClick={handleClick}
          style={{
            position: 'relative',
            display: 'inline-block',
            maxWidth: '100%',
            userSelect: 'none',
            cursor: reviewMode ? 'default' : 'crosshair',
          }}
        >
          <img
            src={imageUrl}
            alt="Imagen de la pregunta"
            draggable={false}
            style={{ maxHeight: '55vh', width: 'auto', maxWidth: '100%', borderRadius: '12px', display: 'block' }}
          />
          {reviewMode &&
            zones.map((z, idx) => (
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
                  background: 'rgba(16,185,129,0.25)',
                  border: '2px solid #34d399',
                  pointerEvents: 'none',
                }}
              />
            ))}
          {value && typeof value.x === 'number' && typeof value.y === 'number' && (
            <div
              style={{
                position: 'absolute',
                left: `${value.x}%`,
                top: `${value.y}%`,
                transform: 'translate(-50%, -50%)',
                width: '28px',
                height: '28px',
                borderRadius: '9999px',
                background: '#e11d48',
                border: '2px solid #fff',
                boxShadow: '0 4px 12px rgba(0,0,0,0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
              }}
            >
              <span style={{ width: '10px', height: '10px', borderRadius: '9999px', background: '#fff' }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── 2. DRAG & DROP (ARRASTRAR ELEMENTOS Y DEFINICIONES) ──────────────────────
export interface DragDropPlayerProps {
  questionKey: string;
  imageUrl?: string | null;
  pins?: DragDropPin[];
  value: { placements?: Record<string, string>; definitions?: Record<string, string> } | null | undefined;
  onChange?: (val: { placements: Record<string, string>; definitions: Record<string, string> }) => void;
  reviewMode?: boolean;
}

export function DragDropPlayer({
  questionKey,
  imageUrl,
  pins = [],
  value,
  onChange,
  reviewMode = false,
}: DragDropPlayerProps) {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const placements = value?.placements || {};
  const definitions = value?.definitions || {};
  const hasDefs = pins.some((p) => String(p.definition || '').trim().length > 0);

  const shuffledItems = useMemo(() => {
    let seed = 0;
    for (let i = 0; i < questionKey.length; i++) seed = (seed * 31 + questionKey.charCodeAt(i)) >>> 0;
    const arr = [...pins];
    for (let i = arr.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [pins, questionKey]);

  const shuffledDefs = useMemo(() => {
    if (!hasDefs) return [] as string[];
    let seed = 17;
    for (let i = 0; i < questionKey.length; i++) seed = (seed * 37 + questionKey.charCodeAt(i)) >>> 0;
    const arr = pins.map((p) => String(p.definition || '').trim()).filter(Boolean);
    for (let i = arr.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [pins, hasDefs, questionKey]);

  const placedIds = Object.values(placements);
  const availableItems = shuffledItems.filter((p) => !placedIds.includes(p.id));

  const placeItemOnPin = (pinId: string, itemId: string) => {
    if (reviewMode || !onChange) return;
    const nextPlacements = { ...placements };
    Object.keys(nextPlacements).forEach((k) => {
      if (nextPlacements[k] === itemId) delete nextPlacements[k];
    });
    if (itemId) nextPlacements[pinId] = itemId;
    else delete nextPlacements[pinId];
    onChange({ placements: nextPlacements, definitions });
    setSelectedItemId(null);
  };

  const setDefForPin = (pinId: string, defText: string) => {
    if (reviewMode || !onChange) return;
    onChange({ placements, definitions: { ...definitions, [pinId]: defText } });
  };

  if (!imageUrl) {
    return <p style={{ fontSize: '0.85rem', color: '#d97706', fontWeight: 600 }}>Esta pregunta no tiene imagen adjunta.</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {!reviewMode && availableItems.length > 0 && (
        <div style={{ padding: '0.75rem', borderRadius: '14px', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.28)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 700, margin: 0 }}>
            {selectedItemId
              ? '👉 Ahora toca el círculo numerado de la imagen donde corresponde:'
              : 'Toca una etiqueta y luego el número en la imagen (o elige directamente abajo):'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {availableItems.map((item) => {
              const active = selectedItemId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItemId(active ? null : item.id)}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '10px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    border: `2px solid ${active ? '#fbbf24' : '#6366f1'}`,
                    background: active ? '#4f46e5' : 'var(--magrana-surface, #ffffff)',
                    color: active ? '#ffffff' : 'var(--magrana-text, #0f172a)',
                    cursor: 'pointer',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', background: 'rgba(2,6,23,0.9)', borderRadius: '16px', padding: '0.5rem', border: '1px solid rgba(51,65,85,0.6)' }}>
        <div style={{ position: 'relative', display: 'inline-block', maxWidth: '100%', userSelect: 'none' }}>
          <img
            src={imageUrl}
            alt="Imagen con puntos"
            draggable={false}
            style={{ maxHeight: '50vh', width: 'auto', maxWidth: '100%', borderRadius: '12px', display: 'block' }}
          />
          {pins.map((pin, idx) => {
            const placedItemId = placements[pin.id];
            const isOccupied = Boolean(placedItemId);
            const isCorrect = reviewMode && placedItemId === pin.id;
            const bg = reviewMode
              ? isCorrect
                ? '#059669'
                : '#e11d48'
              : isOccupied
              ? '#4f46e5'
              : selectedItemId
              ? '#0ea5e9'
              : '#f59e0b';
            return (
              <button
                key={pin.id}
                type="button"
                disabled={reviewMode}
                onClick={() => {
                  if (selectedItemId) {
                    placeItemOnPin(pin.id, selectedItemId);
                  }
                }}
                style={{
                  position: 'absolute',
                  left: `${pin.x}%`,
                  top: `${pin.y}%`,
                  transform: 'translate(-50%, -50%)',
                  width: '28px',
                  height: '28px',
                  borderRadius: '9999px',
                  border: '2px solid #fff',
                  background: bg,
                  color: bg === '#f59e0b' ? '#0f172a' : '#fff',
                  fontSize: '0.75rem',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.45)',
                  cursor: reviewMode ? 'default' : 'pointer',
                }}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {pins.map((pin, idx) => {
          const placedId = placements[pin.id] || '';
          const placedPinObj = pins.find((p) => p.id === placedId);
          const itemOk = reviewMode && placedId === pin.id;
          const chosenDef = definitions[pin.id] || '';
          const defOk =
            reviewMode &&
            hasDefs &&
            chosenDef.trim().toLowerCase() === String(pin.definition || '').trim().toLowerCase();

          return (
            <div
              key={pin.id}
              style={{
                padding: '0.7rem',
                borderRadius: '12px',
                border: `1px solid ${
                  reviewMode
                    ? itemOk && (!hasDefs || defOk)
                      ? '#6ee7b7'
                      : '#fda4af'
                    : 'rgba(148,163,184,0.35)'
                }`,
                background: reviewMode
                  ? itemOk && (!hasDefs || defOk)
                    ? '#ecfdf5'
                    : '#fff1f2'
                  : 'rgba(148,163,184,0.08)',
                color: reviewMode ? '#0f172a' : 'inherit',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: '24px', height: '24px', borderRadius: '9999px', background: '#4f46e5', color: '#fff', fontSize: '0.75rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {idx + 1}
                </span>
                {reviewMode ? (
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                    <span>
                      Alumno: <strong>{placedPinObj?.label || '(vacío)'}</strong>
                    </span>
                    {!itemOk && (
                      <span style={{ padding: '2px 8px', borderRadius: '6px', background: '#d1fae5', color: '#065f46', fontWeight: 700, fontSize: '0.75rem' }}>
                        Correcto: {pin.label}
                      </span>
                    )}
                  </div>
                ) : (
                  <select
                    value={placedId}
                    onChange={(e) => placeItemOnPin(pin.id, e.target.value)}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      maxWidth: '100%',
                      boxSizing: 'border-box',
                      padding: '0.45rem 0.65rem',
                      borderRadius: '8px',
                      border: '1px solid rgba(148,163,184,0.5)',
                      background: 'var(--magrana-surface, #ffffff)',
                      color: 'var(--magrana-text, #0f172a)',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <option value="">-- Selecciona etiqueta para #{idx + 1} --</option>
                    {shuffledItems.map((it) => (
                      <option key={it.id} value={it.id}>
                        {it.label}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {hasDefs && (
                <div style={{ paddingLeft: '2rem' }}>
                  {reviewMode ? (
                    <div style={{ fontSize: '0.78rem' }}>
                      <div>
                        Definición alumno: <strong>{chosenDef || '(vacía)'}</strong>{' '}
                        {defOk ? '✓' : '✗'}
                      </div>
                      {!defOk && pin.definition && (
                        <div style={{ color: '#065f46', fontWeight: 700 }}>
                          Correcta: {pin.definition}
                        </div>
                      )}
                    </div>
                  ) : (
                    <select
                      value={chosenDef}
                      onChange={(e) => setDefForPin(pin.id, e.target.value)}
                      style={{
                        width: '100%',
                        minWidth: 0,
                        maxWidth: '100%',
                        boxSizing: 'border-box',
                        padding: '0.45rem 0.65rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(148,163,184,0.5)',
                        background: 'var(--magrana-surface, #ffffff)',
                        color: 'var(--magrana-text, #0f172a)',
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                      }}
                    >
                      <option value="">-- Selecciona definición para #{idx + 1} --</option>
                      {shuffledDefs.map((d, dIdx) => (
                        <option key={dIdx} value={d}>
                          {d.length > 80 ? `${d.slice(0, 77)}…` : d}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── 3. PIN Y ESCRIBE (MANUAL) ────────────────────────────────────────────────
export interface PinAndWritePlayerProps {
  imageUrl?: string | null;
  value: { x?: number; y?: number; text?: string } | null | undefined;
  onChange?: (val: { x?: number; y?: number; text: string }) => void;
  reviewMode?: boolean;
}

export function PinAndWritePlayer({
  imageUrl,
  value,
  onChange,
  reviewMode = false,
}: PinAndWritePlayerProps) {
  const x = value?.x;
  const y = value?.y;
  const text = value?.text || '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {imageUrl && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {!reviewMode && (
            <p style={{ fontSize: '0.82rem', fontWeight: 600, opacity: 0.85, margin: 0 }}>
              📌 1. Haz clic en la imagen para señalar el punto · 2. Justifica abajo tu respuesta.
            </p>
          )}
          <div style={{ display: 'flex', justifyContent: 'center', background: 'rgba(2,6,23,0.9)', borderRadius: '16px', padding: '0.5rem', border: '1px solid rgba(51,65,85,0.6)' }}>
            <div
              onClick={(e) => {
                if (reviewMode || !onChange) return;
                const [px, py] = getPointerPercent(e);
                onChange({ x: px, y: py, text });
              }}
              style={{
                position: 'relative',
                display: 'inline-block',
                maxWidth: '100%',
                userSelect: 'none',
                cursor: reviewMode ? 'default' : 'crosshair',
              }}
            >
              <img
                src={imageUrl}
                alt="Imagen pin y escribe"
                draggable={false}
                style={{ maxHeight: '48vh', width: 'auto', maxWidth: '100%', borderRadius: '12px', display: 'block' }}
              />
              {typeof x === 'number' && typeof y === 'number' && (
                <div
                  style={{
                    position: 'absolute',
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -50%)',
                    width: '28px',
                    height: '28px',
                    borderRadius: '9999px',
                    background: '#c026d3',
                    border: '2px solid #fff',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'none',
                  }}
                >
                  <span style={{ width: '10px', height: '10px', borderRadius: '9999px', background: '#fff' }} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {reviewMode ? (
        <div style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e4e4e7', background: '#fafafa', color: '#09090b' }}>
          <p style={{ fontSize: '0.72rem', textTransform: 'uppercase', fontWeight: 900, color: '#52525b', margin: '0 0 0.4rem' }}>
            📌 Explicación escrita por el alumno:
          </p>
          <div style={{ fontSize: '0.92rem', fontWeight: 600, whiteSpace: 'pre-wrap', background: '#fff', padding: '0.85rem', borderRadius: '8px', border: '1px solid #e4e4e7' }}>
            {text || <span style={{ color: '#a1a1aa', fontStyle: 'italic', fontWeight: 400 }}>Sin texto redactado</span>}
          </div>
        </div>
      ) : (
        <textarea
          value={text}
          onPaste={(e) => e.preventDefault()}
          onDrop={(e) => e.preventDefault()}
          onChange={(e) => onChange?.({ x, y, text: e.target.value })}
          placeholder="Escribe aquí tu explicación sobre el punto marcado..."
          style={{
            width: '100%',
            minHeight: '120px',
            resize: 'vertical',
            padding: '0.85rem',
            borderRadius: '14px',
            border: '2px solid rgba(148,163,184,0.5)',
            background: 'var(--magrana-surface, #ffffff)',
            color: 'var(--magrana-text, #0f172a)',
            fontSize: '0.95rem',
            userSelect: 'text',
            boxSizing: 'border-box',
          }}
        />
      )}
    </div>
  );
}

// ─── 4. DIBUJAR ENCIMA DE IMAGEN (MANUAL, VECTORIAL LIGERO) ───────────────────
const DRAW_COLORS = [
  { label: 'Rojo', hex: '#ef4444' },
  { label: 'Azul', hex: '#2563eb' },
  { label: 'Verde', hex: '#10b981' },
  { label: 'Amarillo', hex: '#f59e0b' },
  { label: 'Morado', hex: '#9333ea' },
  { label: 'Negro', hex: '#0f172a' },
  { label: 'Blanco', hex: '#ffffff' },
];

export interface DrawOnImagePlayerProps {
  imageUrl?: string | null;
  value: { strokes?: DrawingStroke[] } | null | undefined;
  onChange?: (val: { strokes: DrawingStroke[] }) => void;
  reviewMode?: boolean;
}

export function DrawOnImagePlayer({
  imageUrl,
  value,
  onChange,
  reviewMode = false,
}: DrawOnImagePlayerProps) {
  const strokes: DrawingStroke[] = Array.isArray(value?.strokes) ? value.strokes : [];
  const [color, setColor] = useState('#ef4444');
  const [width, setWidth] = useState(0.9);
  const [draftStroke, setDraftStroke] = useState<DrawingStroke | null>(null);
  const drawingRef = useRef(false);

  if (!imageUrl) {
    return <p style={{ fontSize: '0.85rem', color: '#d97706', fontWeight: 600 }}>Esta pregunta no tiene imagen adjunta.</p>;
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reviewMode || !onChange) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPointerPercent(e);
    setDraftStroke({ color, width, points: [pt] });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drawingRef.current || reviewMode) return;
    const pt = getPointerPercent(e);
    setDraftStroke((prev) => {
      if (!prev) return null;
      const last = prev.points[prev.points.length - 1];
      if (last && Math.hypot(pt[0] - last[0], pt[1] - last[1]) < 0.35) return prev;
      return { ...prev, points: [...prev.points, pt] };
    });
  };

  const finishStroke = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    if (draftStroke && draftStroke.points.length > 0 && onChange) {
      onChange({ strokes: [...strokes, draftStroke] });
    }
    setDraftStroke(null);
  };

  const allStrokes = draftStroke ? [...strokes, draftStroke] : strokes;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {!reviewMode && (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', padding: '0.6rem 0.75rem', borderRadius: '14px', background: 'rgba(148,163,184,0.12)', border: '1px solid rgba(148,163,184,0.3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            {DRAW_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                title={c.label}
                onClick={() => setColor(c.hex)}
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '9999px',
                  backgroundColor: c.hex,
                  border: color === c.hex ? '3px solid #9333ea' : '2px solid rgba(100,116,139,0.5)',
                  transform: color === c.hex ? 'scale(1.15)' : 'scale(1)',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <select
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              style={{
                padding: '0.25rem 0.5rem',
                borderRadius: '8px',
                border: '1px solid rgba(148,163,184,0.5)',
                background: 'var(--magrana-surface, #ffffff)',
                color: 'var(--magrana-text, #0f172a)',
                fontSize: '0.76rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <option value={0.5}>Fino</option>
              <option value={0.9}>Medio</option>
              <option value={1.6}>Grueso</option>
            </select>
            <button
              type="button"
              disabled={strokes.length === 0}
              onClick={() => onChange?.({ strokes: strokes.slice(0, -1) })}
              style={{
                padding: '0.3rem 0.6rem',
                borderRadius: '8px',
                border: '1px solid rgba(148,163,184,0.5)',
                background: 'var(--magrana-surface, #ffffff)',
                color: 'var(--magrana-text, #0f172a)',
                fontSize: '0.76rem',
                fontWeight: 700,
                opacity: strokes.length === 0 ? 0.4 : 1,
                cursor: strokes.length === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              ↶ Deshacer
            </button>
            <button
              type="button"
              disabled={strokes.length === 0}
              onClick={() => onChange?.({ strokes: [] })}
              style={{
                padding: '0.3rem 0.6rem',
                borderRadius: '8px',
                border: '1px solid rgba(239,68,68,0.45)',
                background: 'rgba(239,68,68,0.12)',
                color: '#ef4444',
                fontSize: '0.76rem',
                fontWeight: 700,
                opacity: strokes.length === 0 ? 0.4 : 1,
                cursor: strokes.length === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              🗑️ Borrar
            </button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', background: 'rgba(2,6,23,0.9)', borderRadius: '16px', padding: '0.5rem', border: '1px solid rgba(51,65,85,0.6)' }}>
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          style={{
            position: 'relative',
            display: 'inline-block',
            maxWidth: '100%',
            userSelect: 'none',
            touchAction: reviewMode ? 'auto' : 'none',
            cursor: reviewMode ? 'default' : 'crosshair',
          }}
        >
          <img
            src={imageUrl}
            alt="Lienzo de dibujo"
            draggable={false}
            style={{ maxHeight: '55vh', width: 'auto', maxWidth: '100%', borderRadius: '12px', display: 'block' }}
          />
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          >
            {allStrokes.map((st, idx) => {
              if (!st.points || st.points.length === 0) return null;
              if (st.points.length === 1) {
                return (
                  <circle
                    key={idx}
                    cx={st.points[0][0]}
                    cy={st.points[0][1]}
                    r={st.width * 0.7}
                    fill={st.color}
                  />
                );
              }
              const d = st.points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt[0]} ${pt[1]}`).join(' ');
              return (
                <path
                  key={idx}
                  d={d}
                  fill="none"
                  stroke={st.color}
                  strokeWidth={st.width}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
