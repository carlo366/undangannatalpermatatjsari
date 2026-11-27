const flakes = [
  { left: 3, size: 3, duration: 13, delay: 0 },
  { left: 9, size: 5, duration: 17, delay: 6 },
  { left: 15, size: 3, duration: 14, delay: 3 },
  { left: 22, size: 4, duration: 19, delay: 10 },
  { left: 29, size: 2, duration: 15, delay: 5 },
  { left: 36, size: 5, duration: 18, delay: 12 },
  { left: 43, size: 3, duration: 14, delay: 8 },
  { left: 50, size: 4, duration: 20, delay: 2 },
  { left: 57, size: 2, duration: 16, delay: 11 },
  { left: 64, size: 5, duration: 13, delay: 4 },
  { left: 71, size: 3, duration: 18, delay: 9 },
  { left: 78, size: 4, duration: 15, delay: 1 },
  { left: 85, size: 2, duration: 19, delay: 7 },
  { left: 92, size: 5, duration: 16, delay: 13 },
  { left: 98, size: 3, duration: 14, delay: 5 },
];

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake, index) => (
        <span
          key={index}
          className="snowfall-flake"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `-${flake.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
