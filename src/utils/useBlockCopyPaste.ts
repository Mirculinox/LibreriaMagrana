import { useEffect, useState } from 'react';
import { useMagranaI18n } from '../i18n';
import type { MagranaLocale } from '../i18n/types';

export interface BlockCopyPasteOptions {
  /** Whether copy/paste blocking is active (e.g. false for teachers or review mode). */
  enabled?: boolean;
  /** Allow pasting inside `<input type="url">` fields (e.g. evidence links). Default: false. */
  allowPasteInUrlInputs?: boolean;
  /** Apply `user-select: none` to `document.body` while active. Default: true. */
  disableUserSelect?: boolean;
}

const ANTI_COPY_MESSAGES: Record<
  MagranaLocale,
  { paste: string; pasteOrDrop: string; copyCut: string; drop: string }
> = {
  es: {
    paste: 'Pegar está desactivado en esta actividad. Escribe con tus propias palabras.',
    pasteOrDrop: 'No se permite pegar ni arrastrar texto externo en esta actividad.',
    copyCut: 'Copiar y cortar están desactivados en esta actividad.',
    drop: 'No se permite arrastrar texto externo a las respuestas.',
  },
  ca: {
    paste: 'Enganxar està desactivat en aquesta activitat. Escriu amb les teves pròpies paraules.',
    pasteOrDrop: 'No es permet enganxar ni arrossegar text extern en aquesta activitat.',
    copyCut: 'Copiar i tallar estan desactivats en aquesta activitat.',
    drop: 'No es permet arrossegar text extern a les respostes.',
  },
  va: {
    paste: 'Apegar està desactivat en aquesta activitat. Escriu amb les teues pròpies paraules.',
    pasteOrDrop: 'No es permet apegar ni arrossegar text extern en aquesta activitat.',
    copyCut: 'Copiar i tallar estan desactivats en aquesta activitat.',
    drop: 'No es permet arrossegar text extern a les respostes.',
  },
  gl: {
    paste: 'Pegar está desactivado nesta actividade. Escribe coas túas propias palabras.',
    pasteOrDrop: 'Non se permite pegar nin arrastrar texto externo nesta actividade.',
    copyCut: 'Copiar e cortar están desactivados nesta actividade.',
    drop: 'Non se permite arrastrar texto externo ás respostas.',
  },
  eu: {
    paste: 'Itsastea desgaituta dago jarduera honetan. Idatzi zeure hitzekin.',
    pasteOrDrop: 'Ez da onartzen kanpoko testua itsastea edo arrastatzea jarduera honetan.',
    copyCut: 'Kopiatzea eta ebakitzea desgaituta daude jarduera honetan.',
    drop: 'Ez da onartzen kanpoko testua erantzunetara arrastatzea.',
  },
};

function isAllowedUrlInput(target: EventTarget | null, allowUrl: boolean): boolean {
  if (!allowUrl || !(target instanceof HTMLInputElement)) return false;
  return target.type === 'url';
}

/**
 * Blocks copy, cut, paste (keyboard, context menu, mobile keyboard `beforeinput`, and external drag-drop)
 * on student activity screens so students must read and write answers themselves.
 */
export function useBlockCopyPaste(
  enabledOrOptions: boolean | BlockCopyPasteOptions = true
): string | null {
  const options: BlockCopyPasteOptions =
    typeof enabledOrOptions === 'boolean' ? { enabled: enabledOrOptions } : enabledOrOptions;
  const enabled = options.enabled ?? true;
  const allowPasteInUrlInputs = options.allowPasteInUrlInputs ?? false;
  const disableUserSelect = options.disableUserSelect ?? true;

  const { locale } = useMagranaI18n();
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || typeof document === 'undefined' || typeof window === 'undefined') {
      setNotice(null);
      return;
    }

    const msgs = ANTI_COPY_MESSAGES[locale] || ANTI_COPY_MESSAGES.es;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const warn = (msg: string) => {
      setNotice(msg);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setNotice(null), 2800);
    };

    const onPaste = (e: ClipboardEvent) => {
      if (isAllowedUrlInput(e.target, allowPasteInUrlInputs)) return;
      e.preventDefault();
      e.stopPropagation();
      warn(msgs.paste);
    };

    const onBeforeInput = (e: Event) => {
      if (isAllowedUrlInput(e.target, allowPasteInUrlInputs)) return;
      const inputType = String((e as InputEvent).inputType || '');
      if (
        inputType === 'insertFromPaste' ||
        inputType === 'insertFromPasteAsQuotation' ||
        inputType === 'insertFromDrop' ||
        inputType === 'insertFromYank'
      ) {
        e.preventDefault();
        e.stopPropagation();
        warn(msgs.pasteOrDrop);
      }
    };

    const onCopyOrCut = (e: ClipboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      warn(msgs.copyCut);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      const key = String(e.key || '').toLowerCase();
      const isPasteShortcut = (mod && key === 'v') || (e.shiftKey && key === 'insert');
      const isCopyCutShortcut = mod && (key === 'c' || key === 'x');
      if (isPasteShortcut && isAllowedUrlInput(e.target, allowPasteInUrlInputs)) return;
      if (isPasteShortcut || isCopyCutShortcut) {
        e.preventDefault();
        e.stopPropagation();
        warn(isPasteShortcut ? msgs.paste : msgs.copyCut);
      }
    };

    const onContextMenu = (e: MouseEvent) => {
      if (isAllowedUrlInput(e.target, allowPasteInUrlInputs)) return;
      e.preventDefault();
    };

    const onDrop = (e: DragEvent) => {
      if (isAllowedUrlInput(e.target, allowPasteInUrlInputs)) return;
      const el = e.target as HTMLElement | null;
      const tag = String(el?.tagName || '').toLowerCase();
      const isTextField = tag === 'input' || tag === 'textarea' || Boolean(el?.isContentEditable);
      if (isTextField) {
        e.preventDefault();
        e.stopPropagation();
        warn(msgs.drop);
      }
    };

    window.addEventListener('paste', onPaste, true);
    document.addEventListener('paste', onPaste, true);
    window.addEventListener('beforeinput', onBeforeInput, true);
    document.addEventListener('beforeinput', onBeforeInput, true);
    window.addEventListener('copy', onCopyOrCut, true);
    document.addEventListener('copy', onCopyOrCut, true);
    window.addEventListener('cut', onCopyOrCut, true);
    document.addEventListener('cut', onCopyOrCut, true);
    window.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('contextmenu', onContextMenu, true);
    window.addEventListener('drop', onDrop, true);
    document.addEventListener('drop', onDrop, true);

    const prevUserSelect = document.body.style.userSelect;
    if (disableUserSelect) {
      document.body.style.userSelect = 'none';
    }

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('paste', onPaste, true);
      document.removeEventListener('paste', onPaste, true);
      window.removeEventListener('beforeinput', onBeforeInput, true);
      document.removeEventListener('beforeinput', onBeforeInput, true);
      window.removeEventListener('copy', onCopyOrCut, true);
      document.removeEventListener('copy', onCopyOrCut, true);
      window.removeEventListener('cut', onCopyOrCut, true);
      document.removeEventListener('cut', onCopyOrCut, true);
      window.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('contextmenu', onContextMenu, true);
      window.removeEventListener('drop', onDrop, true);
      document.removeEventListener('drop', onDrop, true);
      if (disableUserSelect) {
        document.body.style.userSelect = prevUserSelect;
      }
    };
  }, [enabled, allowPasteInUrlInputs, disableUserSelect, locale]);

  return notice;
}
