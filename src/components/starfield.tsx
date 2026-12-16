const STARS = [
  [8, 14, 1.6, 3.2],
  [16, 72, 2.1, 5.4],
  [22, 38, 1.4, 4.1],
  [11, 88, 2.4, 6.2],
  [31, 7, 1.5, 3.8],
  [28, 54, 1.8, 5.1],
  [41, 26, 2.2, 4.6],
  [18, 63, 1.3, 7.2],
  [47, 81, 1.7, 3.4],
  [36, 92, 2.0, 5.8],
  [55, 18, 1.4, 4.4],
  [62, 44, 2.3, 6.6],
  [58, 70, 1.6, 3.9],
  [70, 9, 1.9, 5.5],
  [74, 33, 1.5, 4.8],
  [68, 86, 2.1, 6.1],
  [82, 22, 1.4, 3.6],
  [86, 57, 2.4, 5.2],
  [91, 78, 1.7, 4.2],
  [12, 48, 1.3, 6.8],
  [44, 49, 2.0, 3.1],
  [79, 41, 1.8, 7.4],
] as const;

export function Starfield() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {STARS.map(([top, left, size, delay]) => (
        <span
          key={`${top}-${left}`}
          className="star-dot"
          style={{
            top: `${top}%`,
            left: `${left}%`,
            width: size,
            height: size,
            ["--star-delay" as string]: `${delay}s`,
            ["--star-dur" as string]: `${3.4 + (delay % 3)}s`,
          }}
        />
      ))}
    </div>
  );
}
