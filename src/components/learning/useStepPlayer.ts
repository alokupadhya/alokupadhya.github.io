import { useCallback, useEffect, useState } from "react";

/**
 * Generic step player over a precomputed trace. Each simulation computes its
 * full list of `steps` up front (a pure function of its input), and this hook
 * just advances an index — deterministic, trivial to reset, and decoupled from
 * the visualization. Auto-pauses at the end.
 */
export function useStepPlayer<T>(steps: T[], initialSpeed = 700) {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(initialSpeed);

  const total = steps.length;
  const atStart = index <= 0;
  const atEnd = index >= total - 1;

  // New trace (e.g. input changed) → rewind.
  useEffect(() => {
    setIndex(0);
    setIsPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!isPlaying) return;
    if (atEnd) {
      setIsPlaying(false);
      return;
    }
    const id = setTimeout(() => setIndex((i) => Math.min(i + 1, total - 1)), speed);
    return () => clearTimeout(id);
  }, [isPlaying, index, speed, atEnd, total]);

  const play = useCallback(() => {
    if (!total) return;
    // Replay from the start if we're already at the end.
    setIndex((i) => (i >= total - 1 ? 0 : i));
    setIsPlaying(true);
  }, [total]);

  const pause = useCallback(() => setIsPlaying(false), []);
  const toggle = useCallback(() => (isPlaying ? pause() : play()), [isPlaying, pause, play]);

  const stepForward = useCallback(() => {
    setIsPlaying(false);
    setIndex((i) => Math.min(i + 1, total - 1));
  }, [total]);

  const stepBack = useCallback(() => {
    setIsPlaying(false);
    setIndex((i) => Math.max(i - 1, 0));
  }, []);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setIndex(0);
  }, []);

  return {
    index,
    current: steps[index],
    isPlaying,
    speed,
    setSpeed,
    total,
    atStart,
    atEnd,
    play,
    pause,
    toggle,
    stepForward,
    stepBack,
    reset,
  };
}
