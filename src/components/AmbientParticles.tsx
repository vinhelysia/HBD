// Positions stay fixed against the painted sky. Only the light changes.
const stars = [
  [22, 20, 8], [28, 36, 14], [19, 42, 4], [35, 13, 4], [8, 37, 8],
  [27, 55, 6], [31, 48, 3], [37, 32, 4], [48, 7, 5], [62, 14, 7],
  [73, 26, 5], [68, 45, 11], [77, 36, 6], [75, 55, 4], [93, 26, 8],
  [82, 47, 3], [80, 19, 3], [16, 32, 3], [11, 44, 4], [66, 24, 3],
];

export function AmbientParticles() {
  return (
    <div className="starlight">
      {stars.map(([x, y, size], i) => (
        <i
          key={x}
          style={{
            left: x + '%',
            top: y + '%',
            width: size,
            animationDelay: -i * 1.71 + 's',
          }}
        />
      ))}
    </div>
  );
}
