import { useState, useEffect, useCallback, useRef } from 'react';

export interface UseCountdownOptions {
  initialSeconds: number | null;
  autoStart?: boolean;
  onExpire?: () => void;
}

export function useCountdown({
  initialSeconds,
  autoStart = true,
  onExpire,
}: UseCountdownOptions) {
  const [secondsLeft, setSecondsLeft] = useState<number | null>(initialSeconds);
  const [isRunning, setIsRunning] = useState<boolean>(
    autoStart && initialSeconds !== null && initialSeconds > 0
  );
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    setIsRunning(autoStart && initialSeconds !== null && initialSeconds > 0);
  }, [initialSeconds, autoStart]);

  useEffect(() => {
    if (!isRunning || secondsLeft === null || secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          window.clearInterval(timer);
          setIsRunning(false);
          onExpireRef.current?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning, secondsLeft]);

  const pause = useCallback(() => setIsRunning(false), []);
  const resume = useCallback(() => {
    setSecondsLeft((prev) => {
      if (prev !== null && prev > 0) setIsRunning(true);
      return prev;
    });
  }, []);
  const reset = useCallback((nextSeconds?: number | null) => {
    const val = nextSeconds !== undefined ? nextSeconds : initialSeconds;
    setSecondsLeft(val);
    setIsRunning(autoStart && val !== null && val > 0);
  }, [initialSeconds, autoStart]);

  return { secondsLeft, isRunning, pause, resume, reset };
}
