import { useEffect, useState } from 'react';

/**
 * Time inside a repeating loop, counted from mount. Before and After mount together,
 * so they stay in sync, and Replay (a remount) restarts both.
 * t: ms into the current loop. n: how many loops finished.
 */
export function useLoop(length: number) {
  const [ms, setMs] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => setMs(performance.now() - start), 50);
    return () => clearInterval(id);
  }, []);
  return { t: ms % length, n: Math.floor(ms / length) };
}
