import { useEffect, useState } from 'react';

export interface CountdownState {
  status: 'coming-soon' | 'active' | 'live';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeCountdown(targetMs: number): CountdownState {
  const now = Date.now();
  const diff = targetMs - now;
  if (diff <= 0) {
    return { status: 'live', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { status: 'active', days, hours, minutes, seconds };
}

export function useCountdown(eventDateISO: string | null): CountdownState {
  const parsedMs = eventDateISO ? Date.parse(eventDateISO) : NaN;
  const isValidDate = !Number.isNaN(parsedMs);

  const [state, setState] = useState<CountdownState>(() => {
    if (!isValidDate) {
      return { status: 'coming-soon', days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return computeCountdown(parsedMs);
  });

  useEffect(() => {
    if (!isValidDate) {
      setState({ status: 'coming-soon', days: 0, hours: 0, minutes: 0, seconds: 0 });
      return;
    }

    setState(computeCountdown(parsedMs));
    const timer = window.setInterval(() => {
      setState(computeCountdown(parsedMs));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isValidDate, parsedMs]);

  return state;
}
