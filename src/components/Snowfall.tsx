import type { CSSProperties } from "react";

const flakes = [
  { left: 3, size: 3, duration: 13, delay: 0, drift: 32, sparkle: false },
  { left: 9, size: 5, duration: 17, delay: 6, drift: -26, sparkle: false },
  { left: 15, size: 3, duration: 14, delay: 3, drift: 21, sparkle: true },
  { left: 22, size: 4, duration: 19, delay: 10, drift: -34, sparkle: false },
  { left: 29, size: 2, duration: 15, delay: 5, drift: 28, sparkle: false },
  { left: 36, size: 5, duration: 18, delay: 12, drift: -22, sparkle: true },
  { left: 43, size: 3, duration: 14, delay: 8, drift: 36, sparkle: false },
  { left: 50, size: 4, duration: 20, delay: 2, drift: -30, sparkle: false },
  { left: 57, size: 2, duration: 16, delay: 11, drift: 24, sparkle: true },
  { left: 64, size: 5, duration: 13, delay: 4, drift: -38, sparkle: false },
  { left: 71, size: 3, duration: 18, delay: 9, drift: 29, sparkle: false },
  { left: 78, size: 4, duration: 15, delay: 1, drift: -24, sparkle: true },
  { left: 85, size: 2, duration: 19, delay: 7, drift: 34, sparkle: false },
  { left: 92, size: 5, duration: 16, delay: 13, drift: -28, sparkle: false },
  { left: 98, size: 3, duration: 14, delay: 5, drift: 22, sparkle: true },
  { left: 6, size: 2, duration: 20, delay: 14, drift: -30, sparkle: false },
  { left: 19, size: 4, duration: 15, delay: 16, drift: 25, sparkle: false },
  { left: 32, size: 3, duration: 18, delay: 18, drift: -36, sparkle: true },
  { left: 45, size: 5, duration: 14, delay: 15, drift: 28, sparkle: false },
  { left: 58, size: 2, duration: 17, delay: 19, drift: -24, sparkle: false },
  { left: 72, size: 4, duration: 13, delay: 17, drift: 35, sparkle: true },
  { left: 87, size: 3, duration: 19, delay: 20, drift: -32, sparkle: false },
];

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake, index) => {
        const style: CSSProperties & { "--snow-drift": string } = {
          left: `${flake.left}%`,
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          animationDuration: `${flake.duration}s`,
          animationDelay: `-${flake.delay}s`,
          "--snow-drift": `${flake.drift}px`,
        };

        return (
          <span
            key={index}
            className={`snowfall-flake${flake.sparkle ? " snowfall-sparkle" : ""}`}
            style={style}
          />
        );
      })}
    </div>
  );
}
