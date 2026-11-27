import { useEffect, useState } from "react";

export interface CountdownValue {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getNowInJakartaMs(): number {
  // Representasi waktu "sekarang" dibandingkan terhadap target ISO yang sudah
  // membawa offset +07:00 (Asia/Jakarta), sehingga perbandingan epoch-ms ini
  // selalu benar terlepas dari zona waktu perangkat pengunjung.
  return Date.now();
}

export function useCountdown(targetIso: string): CountdownValue {
  const target = new Date(targetIso).getTime();
  const [value, setValue] = useState<CountdownValue>(() => diff(target));

  useEffect(() => {
    const interval = setInterval(() => setValue(diff(target)), 1000);
    return () => clearInterval(interval);
  }, [target]);

  return value;
}

function diff(target: number): CountdownValue {
  const now = getNowInJakartaMs();
  const delta = target - now;
  if (delta <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(delta / (1000 * 60 * 60 * 24));
  const hours = Math.floor((delta / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((delta / (1000 * 60)) % 60);
  const seconds = Math.floor((delta / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}
